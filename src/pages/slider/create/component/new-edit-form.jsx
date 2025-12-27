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

import { createSlider, updateSlider } from 'src/services/slider';

import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import SelectFileComponent from 'src/components/selectFileModal';
import VideoSelectBox, { videoConvertDataToValue } from 'src/components/videos/selectBox';



export function NewEditForm({ currentItem, isEdit }) {
  const router = useRouter();

  // ----------------------------------------------------------------------

  const NewUserSchema = zod.object({

    title: zod.string(),
    summary: zod.string(),
    score: zod.string().nullable(),
    video: zod.object({
      label: zod.string().min(1, { message: 'محتوا اجباری است!' }),
      value: zod.number().min(1, { message: 'محتوا اجباری است!' }),
    }, { message: 'محتوا اجباری است!' }),
    // poster: schemaHelper.file(),
    // trailer: schemaHelper.file(),

  });

  // ----------------------------------------------------------------------

  const defaultValues = useMemo(
    () => ({
      title: currentItem?.title || '',
      summary: currentItem?.summary || '',
      video: currentItem?.link && videoConvertDataToValue(currentItem?.link) || null,
      poster: (currentItem?.poster && ({ fileUrl: currentItem?.poster, fileAddressUrl: currentItem?.posterUrl })) || '',
      trailer: (currentItem?.video && ({ fileUrl: currentItem?.video, fileAddressUrl: currentItem?.videoUrl })) || '',
      score: currentItem?.score || '',
      order: currentItem?.order || '',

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
        "summary": values.summary,
        "linkId": values?.video?.value,
        "video": values?.trailer?.fileUrl,
        "poster": values?.poster?.fileUrl,
        "score": values?.score,
        "order": values?.order,
      }

      if (isEdit) {
        await updateSlider(currentItem?.id, sendData);

      } else {

        await createSlider(sendData);
      }

      reset();
      toast.success(isEdit ? 'اسلایدر با موفقیت ویرایش شد' : 'اسلایدر با موفقیت ساخته شد!');
      router.push(paths.dashboard.slider.list);
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Card sx={{ p: 3 }}>
        <Grid container spacing={3}>



          <Grid xs={12} md={12}>
            <Field.Text name="title" label="عنوان" />
          </Grid>

          <Grid xs={12} md={4} alignSelf="center">
            <Typography sx={{ fonsize: 12 }}>پوستر(سایز پیشنهادی ۱۹۲۰ در ۱۰۸۰ میباشد)</Typography>
          </Grid>

          <Grid xs={12} md={6}>
            <SelectFileComponent
              name="poster"
              width="100%"
              cardSx={{
                aspectRatio: "1920 / 1080"
              }}
              boxHeight='100%'
              label="پوستر(سایز پیشنهادی ۱۹۲۰ در ۱۰۸۰ میباشد)"
            />
          </Grid>

          <Grid xs={12} md={12}>
            <Field.Text name="summary" label="توضیحات خلاصه" multiline rows={4} />
          </Grid>

          <Grid xs={12} md={12}>
            <VideoSelectBox
              name='video'
              label='محتوا مورد نظر'
            />
          </Grid>


          <Grid xs={12} md={12}>
            <Field.Text name="score" label="امتیاز" />
          </Grid>

          <Grid xs={12} md={4} alignSelf="center">
            <Typography sx={{ fonsize: 12 }}>ویدیو کوتاه در حد 5 ثانیه</Typography>
          </Grid>

          <Grid xs={12} md={6}>
            <SelectFileComponent
              name="trailer"
              width="100%"
              cardSx={{
                aspectRatio: "1920 / 1080"
              }}
              boxHeight='100%'
              label="ویدیو کوتاه در حد 5 ثانیه"
            />
          </Grid>

          <Grid xs={12} md={12}>
            <Field.Text name="order" label="ترتیب" type="number" />
          </Grid>





          {/* 
          <Grid xs={12} md={12}>
            <Field.Upload name="videoFile" label="ویدیو" accept={'video/*'} />
          </Grid> */}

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
