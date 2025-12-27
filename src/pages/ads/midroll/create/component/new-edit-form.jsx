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

import { convertSecondToTime, convertTimeToSecond } from 'src/utils/helper';

import { createMidroll, updateMidroll } from 'src/services/ads';

import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import SelectFileComponent from 'src/components/selectFileModal';
import ObjectSelectBox, { ObjectsConvertDataToValue } from 'src/components/video/selectBox';



export function NewEditForm({ currentItem, isEdit }) {
  const router = useRouter();

  // ----------------------------------------------------------------------

  const NewUserSchema = zod.object({

    // ad: schemaHelper.file(),
    title: zod.string().min(1, { message: "عنوان اجباری است" }),
    timestamp: zod.string().min(1, { message: "زمان پخش اجباری است" }),
    video: zod.object({
      label: zod.string().min(1, { message: 'محتوا اجباری است!' }),
      value: zod.number().min(1, { message: 'محتوا اجباری است!' }),
    }, { message: 'محتوا اجباری است!' }),

  });

  // ----------------------------------------------------------------------

  const defaultValues = useMemo(
    () => ({
      ad: (currentItem?.ads && ({ fileUrl: currentItem?.ads, fileAddressUrl: currentItem?.adsUrl })) || '',
      title: currentItem?.title || '',
      timestamp: (currentItem?.timestampSeconds || currentItem?.timestampInput) && convertSecondToTime(currentItem?.timestampSeconds || currentItem?.timestampInput) || '',
      video: currentItem?.object && ObjectsConvertDataToValue(currentItem?.object) || null,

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
        "timestampSeconds": convertTimeToSecond(values.timestamp),
        "timestampInput": convertTimeToSecond(values.timestamp),
        "ads": values?.ad?.fileUrl,
        "objectId": values?.video?.value
      }

      if (isEdit) {
        await updateMidroll(currentItem?.id, sendData);

      } else {

        await createMidroll(sendData);
      }

      reset();
      toast.success(isEdit ? 'تبلیغ با موفقیت ویرایش شد' : 'تبلیغ با موفقیت ساخته شد!');
      router.push(paths.dashboard.midroll.list);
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

          <Grid xs={12} md={12} alignSelf="center">
            <Field.Text name="timestamp" label="زمان نمایش"
              helperText="M:SS"
            />
          </Grid>

          <Grid xs={12} md={12}>
            <ObjectSelectBox
              name='video'
              label='ویدیو'
            />
          </Grid>

          <Grid xs={12} md={3} alignSelf="center">
            <Typography>تبلیغ</Typography>
          </Grid>


          <Grid xs={12} md={6}>

            <SelectFileComponent
              name="ad"
              width="100%"
              cardSx={{
                aspectRatio: "1920 / 1080"
              }}
              boxHeight='100%'
              label='انتخاب تبلیغ'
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
