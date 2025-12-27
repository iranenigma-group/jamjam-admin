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

import { convertSecondToTime, convertTimeToSecond } from 'src/utils/helper';

import { createVideoCard, updateVideoCard } from 'src/services/videoCard';

import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import ObjectSelectBox, { ObjectsConvertDataToValue } from 'src/components/video/selectBox';
import SerialQuizSelectBox, { serialQuizConvertDataToValue } from 'src/components/quizzes/serialQuiz/selectBox';



export function NewEditForm({ currentItem, isEdit }) {
  const router = useRouter();

  // ----------------------------------------------------------------------

  const NewUserSchema = zod.object({

    title: zod.string().min(1, { message: "عنوان اجباری است" }),
    timestamp: zod.string().min(1, { message: "زمان پخش اجباری است" }),
    object: zod.object({
      label: zod.string().min(1, { message: 'ویدیو اجباری است!' }),
      value: zod.number().min(1, { message: 'ویدیو اجباری است!' }),
    }, { message: 'ویدیو اجباری است!' }),
    quiz: zod.object({
      label: zod.string().min(1, { message: 'کوییز اجباری است!' }),
      value: zod.number().min(1, { message: 'کوییز اجباری است!' }),
    }, { message: 'کوییز اجباری است!' }),



  });

  // ----------------------------------------------------------------------

  const defaultValues = useMemo(
    () => ({
      title: currentItem?.title || '',
      timestamp: (currentItem?.timestampSeconds || currentItem?.timestampInput) && convertSecondToTime(currentItem?.timestampInput) || '',
      object: currentItem?.object && ObjectsConvertDataToValue(currentItem?.object) || null,
      quiz: currentItem?.quiz && serialQuizConvertDataToValue(currentItem?.quiz) || null,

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
        "quizId": values?.quiz?.value,
        // "quizId": 1,
        "objectId": values?.object?.value,
      }

      if (isEdit) {
        await updateVideoCard(currentItem?.id, sendData);

      } else {

        await createVideoCard(sendData);
      }

      reset();
      toast.success(isEdit ? 'کارت ویدیو با موفقیت ویرایش شد' : 'کارت ویدیو با موفقیت ساخته شد!');
      router.push(paths.dashboard.videoCard.list);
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
              name='object'
              label='ویدیو'
            />
          </Grid>

          <Grid xs={12} md={12}>
            <SerialQuizSelectBox
              name='quiz'
              label='کوییز'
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
