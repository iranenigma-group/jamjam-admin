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

import { createQuiz, updateQuiz } from 'src/services/quiz';

import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import SelectFileComponent from 'src/components/selectFileModal';




export function NewEditForm({ currentItem, isEdit }) {
  const router = useRouter();

  // ----------------------------------------------------------------------

  const NewUserSchema = zod.object({

    title: zod.string().min(1, { message: " اجباری است" }),

    // poster: schemaHelper.file(),
    // videoFile: schemaHelper.file(),

    timer: zod.number().min(0, { message: " تایمر اجباری است" }),

  });

  // ----------------------------------------------------------------------

  const defaultValues = useMemo(
    () => ({
      title: currentItem?.category || '',
      poster: (currentItem?.poster && ({ fileUrl: currentItem?.poster, fileAddressUrl: currentItem?.posterUrl })) || '',
      videoFile: (currentItem?.videoObject && ({ fileUrl: currentItem?.videoObject, fileAddressUrl: currentItem?.videoObjectUrl })) || '',
      timer: currentItem?.timer || '',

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
        "category": values.title,
        "timer": values.timer,
        "videoObject": values?.videoFile?.fileUrl,
        "poster": values?.poster?.fileUrl
      }

      if (isEdit) {
        await updateQuiz(currentItem?.id, sendData);

      } else {

        await createQuiz(sendData);
      }

      reset();
      toast.success(isEdit ? 'کوییز با موفقیت ویرایش شد' : 'کوییز با موفقیت ساخته شد!');
      router.push(paths.dashboard.singleQuiz.list);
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
            <Field.Text name="timer" label="تایمر" type="number" />
          </Grid>

          <Grid xs={12} md={12} container>
            <Grid xs={12} md={3} alignSelf="center">
              <Typography>پوستر (<span dir="ltr">400x250</span>)</Typography>
            </Grid>


            <Grid xs={12} md={6}>
              <SelectFileComponent
                name="poster"
                width="100%"
                cardSx={{
                  aspectRatio: "400 / 250"
                }}
                boxHeight='100%'
                label='پوستر'
              />
            </Grid>
          </Grid>

          <Grid xs={12} md={12} container>
            <Grid xs={12} md={3} alignSelf="center" >
              <Typography>ویدیو</Typography>
            </Grid>


            <Grid xs={12} md={6}>
              <SelectFileComponent
                name="videoFile"
                width="100%"
                cardSx={{
                  aspectRatio: "16 / 9"
                }}
                boxHeight='100%'
                label='ویدیو'
              />
            </Grid>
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
