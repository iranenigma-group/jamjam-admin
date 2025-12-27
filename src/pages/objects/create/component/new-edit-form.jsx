import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { useMemo, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';
import LoadingButton from '@mui/lab/LoadingButton';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { sendDateToApi } from 'src/utils/format-time';

import { createObject, updateObject } from 'src/services/objects';

import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import DatePickerComponent from 'src/components/datePicker';
import VideoSelectBox from 'src/components/videos/selectBox';
import SelectFileComponent from 'src/components/selectFileModal';
import SeasonSelectBox, { SeasonsConvertDataToValue } from 'src/components/season/selectBox';



export function NewEditForm({ currentItem, isEdit }) {
  const router = useRouter();

  // ----------------------------------------------------------------------

  const NewItemSchema = zod.object({

    title: zod.string().min(1, { message: 'عنوان اجباری است!' }),
    description: zod.string().optional(),
    // poster: zod.string().min(1, { message: 'پوستر اجباری است!' }),
    count: zod.number().min(0, { message: 'تعداد اجباری است!' }),
    content: zod.object({
      label: zod.string().min(1, { message: 'محتوا اجباری است!' }),
      value: zod.number().min(0, { message: 'محتوا اجباری است!' }),
    }),
    season: zod.object({
      label: zod.string().min(1, { message: 'فصل اجباری است!' }),
      value: zod.number().min(0, { message: 'فصل اجباری است!' }),
    }, { message: "فصل اجباری است" }),

    // videoFile: schemaHelper.file({
    //   message: { required_error: 'فایل ویدیو اجباری است!' },
    // }),


  });

  // ----------------------------------------------------------------------

  const defaultValues = useMemo(
    () => ({
      title: currentItem?.title || '',
      description: currentItem?.description || '',
      broadcastDate: currentItem?.broadcastDate && `${currentItem?.broadcastDate}Z` || '',
      poster: (currentItem?.poster && ({ fileUrl: currentItem?.poster, fileAddressUrl: currentItem?.posterUrl })) || null,
      count: currentItem?.count || 0,
      season: (currentItem?.season && SeasonsConvertDataToValue(currentItem?.season)) || '',
      content: (currentItem?.video && ({ label: currentItem?.video?.title, value: currentItem?.video?.id })) || null,
      videoFile: (currentItem?.videoObject && ({ fileUrl: currentItem?.videoObject, fileAddressUrl: currentItem?.videoObjectUrl })) || null,

    }),
    [currentItem]
  );

  const methods = useForm({
    mode: 'onSubmit',
    resolver: zodResolver(NewItemSchema),
    defaultValues,
  });

  const {
    reset,
    watch,
    setValue,
    control,
    handleSubmit,
    formState: { isSubmitting, errors },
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
        "videoId": values?.content?.value,
        "videoObject": values?.videoFile?.fileUrl,
        "description": values.description,
        "poster": values?.poster?.fileUrl,
        "count": values.count,
        "broadcastDate": sendDateToApi(values.broadcastDate),
        "seasonId": values?.season?.value
      }

      if (isEdit) {
        await updateObject(currentItem?.id, sendData);

      } else {

        await createObject(sendData);
      }

      reset();
      toast.success(isEdit ? 'آبجکت با موفقیت ویرایش شد' : 'آبجکت با موفقیت ساخته شد!');
      router.push(`${paths.dashboard.objects.list}${window?.location.search}`);
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Card sx={{ p: 3 }}>
        <Grid container spacing={3}>

          <Grid xs={12} md={12}>
            <SelectFileComponent
              name="poster"
              width="200px"
              boxHeight='150px'
              label='انتخاب عکس'
            />

          </Grid>

          <Grid xs={12} md={6}>
            <Field.Text name="title" label="عنوان" />
          </Grid>

          <Grid xs={12} md={6}>
            <VideoSelectBox
              label='محتوا را انتخاب کنید'
              name='content'
            />
          </Grid>

          <Grid xs={12} md={6}>
            <SeasonSelectBox
              label='فصول'
              name='season'
            />
          </Grid>

          <Grid xs={12} md={6}>
            <Field.Text name="count" label="تعداد" type="number" />
          </Grid>

          <Grid xs={12} md={12} alignSelf="center">

            <DatePickerComponent
              value={new Date(values?.broadcastDate)}
              onChange={value => setValue("broadcastDate", value)}
              textFieldProps={{
                label: "زمان نمایش در سایت",
                sx: {
                  width: "100%"
                }
              }}

              withTime

            />
          </Grid>

          <Grid xs={12} md={12}>
            <Field.Text name="description" label="توضیحات" multiline rows={4} />
          </Grid>


          <Grid xs={12} md={12}>
            <SelectFileComponent
              name="videoFile"
              width="100%"
              cardSx={{
                aspectRatio: "1920 / 1080"
              }}
              boxHeight='100%'
              label='ویدیو'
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
