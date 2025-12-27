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

import { createSerialQuiz, updateSerialQuiz } from 'src/services/quiz';

import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import SelectFileComponent from 'src/components/selectFileModal';
import SingleQuizSelectBox, { singleQuizConvertDataToOption } from 'src/components/quizzes/singleQuiz/selectBox';




export function NewEditForm({ currentItem, isEdit }) {
  const router = useRouter();

  // ----------------------------------------------------------------------

  const NewUserSchema = zod.object({

    title: zod.string().min(1, { message: " اجباری است" }),

    // poster: schemaHelper.file(),

    quizzes: zod.array(
      zod.object({
        label: zod.string().min(1, { message: 'کوییز اجباری است!' }),
        value: zod.number().min(1, { message: 'کوییز اجباری است!' }),
      })
    ).min(1, { message: 'حداقل یک کوییز انتخاب کنید!' }),

  });

  // ----------------------------------------------------------------------

  const defaultValues = useMemo(
    () => ({
      title: currentItem?.title || '',
      poster: (currentItem?.poster && ({ fileUrl: currentItem?.poster, fileAddressUrl: currentItem?.posterUrl })) || '',
      quizzes: currentItem?.choice && singleQuizConvertDataToOption(currentItem?.choice) || [],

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
        "quizIds": values.quizzes?.map(item => item?.value) || []
      }

      if (isEdit) {
        await updateSerialQuiz(currentItem?.id, sendData);

      } else {

        await createSerialQuiz(sendData);
      }

      reset();
      toast.success(isEdit ? 'کوییز سریالی با موفقیت ویرایش شد' : 'کوییز سریالی با موفقیت ساخته شد!');
      router.push(paths.dashboard.serialQuiz.list);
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


          <Grid xs={12} md={12} alignSelf="center">
            <SingleQuizSelectBox
              name='quizzes'
              label='کوییز ها'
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
