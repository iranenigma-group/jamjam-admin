import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { useMemo, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import { Typography } from '@mui/material';
import Grid from '@mui/material/Unstable_Grid2';
import LoadingButton from '@mui/lab/LoadingButton';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { sendDateToApi } from 'src/utils/format-time';

import { createLive, updateLive } from 'src/services/live';

import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import DatePickerComponent from 'src/components/datePicker';
import SelectFileComponent from 'src/components/selectFileModal';
import VideoSelectBox, { videoConvertDataToValue } from 'src/components/videos/selectBox';
import DaySelectBox, { daySelectConvertDataToOptionJustText } from 'src/components/daySelectBox';




export function NewEditForm({ currentItem, isEdit }) {
  const router = useRouter();

  // ----------------------------------------------------------------------

  const NewUserSchema = zod.object({

    title: zod.string().min(1, { message: "عنوان اجباری است" }),
    // poster: schemaHelper.file(),
    // posterMobile: schemaHelper.file(),
    timer: zod.string().min(1, { message: "تایمر اجباری است" }),
    link: zod.string().min(1, { message: "تایمر اجباری است" }),
    video: zod.object({
      label: zod.string().min(1, { message: 'محتوا اجباری است!' }),
      value: zod.number().min(1, { message: 'محتوا اجباری است!' }),
    }, { message: 'محتوا اجباری است!' }),
    liveTime: zod.number().min(0, { message: " زمان لایو اجباری است" }),
    repeatable: zod.boolean(),

  });

  // ----------------------------------------------------------------------

  const defaultValues = useMemo(
    () => ({
      title: currentItem?.title || '',
      poster: (currentItem?.poster && ({ fileUrl: currentItem?.poster, fileAddressUrl: currentItem?.posterUrl })) || '',
      posterMobile: (currentItem?.posterMobile && ({ fileUrl: currentItem?.posterMobile, fileAddressUrl: currentItem?.posterMobileUrl })) || '',
      timer: currentItem?.timer && `${currentItem?.timer}Z` || '',
      link: currentItem?.link || '',
      liveTime: currentItem?.liveTime || 0,
      video: currentItem?.notLive && videoConvertDataToValue(currentItem?.notLive) || null,
      repeatable: currentItem?.repeatable || false,
      daysOfWeek: currentItem?.daysOfWeek && daySelectConvertDataToOptionJustText(currentItem?.daysOfWeek?.split(",")) || [],

    }),
    [currentItem]
  );

  const methods = useForm({
    mode: 'onSubmit',
    resolver: zodResolver(NewUserSchema),
    defaultValues,
  });

  const {
    reset,
    watch,
    control,
    setValue,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const values = watch();

  useEffect(() => {
    if (isEdit && currentItem) {
      reset(defaultValues);
    }
    if (!isEdit) {
      reset(defaultValues);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEdit, currentItem]);

  const onSubmit = handleSubmit(async (data) => {
    try {

      const sendData = {
        "title": values.title,

        "poster": values?.poster?.fileUrl,
        "posterMobile": values?.posterMobile?.fileUrl,

        "daysOfWeek": values?.daysOfWeek?.map(item => item?.value)?.join(',') || "",
        "liveTime": values.liveTime,
        "videoId": values?.video?.value,
        "link": values?.link,
        "timer": sendDateToApi(values.timer),
        "repeatable": values?.repeatable,
      }

      if (isEdit) {
        await updateLive(currentItem?.id, sendData);

      } else {

        await createLive(sendData);
      }

      reset();
      toast.success(isEdit ? 'پخش زنده صفحه اصلی با موفقیت ویرایش شد' : 'پخش زنده صفحه اصلی با موفقیت ساخته شد!');
      router.push(paths.dashboard.live.list);
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Card sx={{ p: 3 }}>
        <Grid container spacing={3}>



          <Grid xs={12} md={12} alignSelf="center">
            <Field.Text name="title" label="عنوان" />
          </Grid>

          <Grid xs={12} md={12} container>
            <Grid xs={12} md={3} alignSelf="center">
              <Typography>پوستر (<span dir="ltr">437 x 224</span>)</Typography>
            </Grid>


            <Grid xs={12} md={6}>
              <SelectFileComponent
                name="poster"
                width="100%"
                cardSx={{
                  aspectRatio: "437 / 224"
                }}
                boxHeight='100%'
                label='پوستر'
              />
            </Grid>
          </Grid>

          <Grid xs={12} md={12} container>
            <Grid xs={12} md={3} alignSelf="center" >
              <Typography>پوستر موبایل (<span dir="ltr">100 x 100</span>)</Typography>
            </Grid>


            <Grid xs={12} md={3}>
              <SelectFileComponent
                name="posterMobile"
                width="100%"
                cardSx={{
                  aspectRatio: "1 / 1"
                }}
                boxHeight='100%'
                label='پوستر موبایل'
              />
            </Grid>
          </Grid>

          <Grid xs={12} md={12} alignSelf="center">

            <DatePickerComponent
              value={new Date(values?.timer)}
              onChange={value => setValue("timer", value)}
              textFieldProps={{
                label: "تایمر",
                sx: {
                  width: "100%"
                }
              }}

              withTime

            />
          </Grid>

          <Grid xs={12} md={12}>
            <VideoSelectBox
              name='video'
              label='ویدیو'
            />
          </Grid>

          <Grid xs={12} md={12} alignSelf="center">
            <Field.Text name="link" label="لینک" />
          </Grid>

          <Grid xs={12} md={12} alignSelf="center">
            <Field.Text name="liveTime" label="مدت زمان لایو ماندن (دقیقه)" type="number" />
          </Grid>

          <Grid xs={12} md={12}>
            <Field.Switch
              name="repeatable"
              labelPlacement="start"
              label={
                <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                  تکرار در روز های هفته
                </Typography>
              }
              sx={{ mx: 0, width: 1, justifyContent: 'space-between' }}
            />
          </Grid>

          <Grid xs={12} md={12} alignSelf="center">
            <DaySelectBox
              name='daysOfWeek'
              label='روزهای هفته برای تکرار'
              multiple
            />

          </Grid>




        </Grid>
        <Stack alignItems="flex-end" sx={{ mt: 3 }}>
          <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
            ذخیره
          </LoadingButton>
        </Stack>
      </Card>
    </Form >
  );
}
