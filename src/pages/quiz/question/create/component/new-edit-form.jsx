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

import { createQuestion, updateQuestion } from 'src/services/quiz';

import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import SingleQuizSelectBox, { singleQuizConvertDataToValue } from 'src/components/quizzes/singleQuiz/selectBox';




export function NewEditForm({ currentItem, isEdit }) {
  const router = useRouter();

  // ----------------------------------------------------------------------

  const NewUserSchema = zod.object({

    question: zod.string().min(1, { message: "متن سوال اجباری است" }),
    one: zod.string().min(1, { message: "گزینه اول اجباری است" }),
    two: zod.string().min(1, { message: "گزینه دوم اجباری است" }),
    three: zod.string().min(1, { message: "گزینه سوم اجباری است" }),
    four: zod.string().min(1, { message: "گزینه چهارم اجباری است" }),

    timestamp: zod.string().min(1, { message: "زمان پخش اجباری است" }),


    quiz: zod.object({
      label: zod.string().min(1, { message: 'محتوا اجباری است!' }),
      value: zod.number().min(1, { message: 'محتوا اجباری است!' }),
    }, { message: 'محتوا اجباری است!' }),
    answer: zod.number().min(0, { message: "گزینه درست اجباری است" }),

  });

  // ----------------------------------------------------------------------

  const defaultValues = useMemo(
    () => ({
      question: currentItem?.question || '',
      one: currentItem?.one || '',
      two: currentItem?.two || '',
      three: currentItem?.three || '',
      four: currentItem?.four || '',
      timestamp: ((currentItem?.timestampSeconds || currentItem?.timestampInput) && convertSecondToTime(currentItem?.timestampSeconds || currentItem?.timestampInput)) || '',
      answer: currentItem?.answer || 0,
      quiz: currentItem?.choice && singleQuizConvertDataToValue(currentItem?.choice) || null,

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
        "question": values.question,
        "answer": values.answer,
        "one": values.one,
        "two": values.two,
        "three": values.three,
        "four": values.four,
        "timestampInput": convertTimeToSecond(values.timestamp),
        "timestampSeconds": convertTimeToSecond(values.timestamp),
        "quizId": values.quiz?.value
      }

      if (isEdit) {
        await updateQuestion(currentItem?.id, sendData);

      } else {

        await createQuestion(sendData);
      }

      reset();
      toast.success(isEdit ? 'سوال با موفقیت ویرایش شد' : 'سوال با موفقیت ساخته شد!');
      router.push(paths.dashboard.question.list);
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Card sx={{ p: 3 }}>
        <Grid container spacing={3}>

          <Grid xs={12} md={12}>
            <SingleQuizSelectBox
              name='quiz'
              label='کوییز'
            />
          </Grid>

          <Grid xs={12} md={12}>
            <Field.Text name="question" label="متن سوال" />
          </Grid>

          <Grid xs={12} md={12}>
            <Field.Text name="answer" label="گزینه درست" type="number" />
          </Grid>

          <Grid xs={12} md={12}>
            <Field.Text name="one" label="گزینه اول" />
          </Grid>

          <Grid xs={12} md={12}>
            <Field.Text name="two" label="گزینه دوم" />
          </Grid>

          <Grid xs={12} md={12}>
            <Field.Text name="three" label="گزینه سوم" />
          </Grid>

          <Grid xs={12} md={12}>
            <Field.Text name="four" label="گزینه چهارم" />
          </Grid>

          <Grid xs={12} md={12} alignSelf="center">
            <Field.Text name="timestamp" label="زمان نمایش"
              helperText="M:SS"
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
