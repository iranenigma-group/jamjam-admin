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

import { createUsersQuestion, updateUsersQuestion } from 'src/services/quiz';

import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import UserSelectBox, { userConvertDataToValue } from 'src/components/user/selectBox';
import QuestionSelectBox, { questionConvertDataToValue } from 'src/components/question/selectBox';




export function NewEditForm({ currentItem, isEdit }) {
  const router = useRouter();

  // ----------------------------------------------------------------------

  const NewUserSchema = zod.object({
    question: zod.object({
      label: zod.string().min(1, { message: 'سوال اجباری است!' }),
      value: zod.number().min(1, { message: 'سوال اجباری است!' }),
    }, { message: 'سوال اجباری است!' }),
    user: zod.object({
      label: zod.string().min(1, { message: 'کاربر اجباری است!' }),
      value: zod.number().min(1, { message: 'کاربر اجباری است!' }),
    }, { message: 'کاربر اجباری است!' }),

    attempted: zod.boolean(),
    correct: zod.boolean(),

  });

  // ----------------------------------------------------------------------

  const defaultValues = useMemo(
    () => ({
      user: currentItem?.user && userConvertDataToValue(currentItem?.user) || null,
      question: currentItem?.question && questionConvertDataToValue(currentItem?.question) || null,
      attempted: currentItem?.attempted || false,
      correct: currentItem?.correct || false,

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
        "userId": values?.user?.value,
        "questionId": values?.question?.value,
        "attempted": values?.attempted,
        "correct": values?.correct,
      }

      if (isEdit) {
        await updateUsersQuestion(currentItem?.id, sendData);

      } else {

        await createUsersQuestion(sendData);
      }

      reset();
      toast.success(isEdit ? 'نتایج مسابقه با موفقیت ویرایش شد' : 'نتایج مسابقه با موفقیت ساخته شد!');
      router.push(paths.dashboard.userQuestion.list);
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Card sx={{ p: 3 }}>
        <Grid container spacing={3}>

          <Grid xs={12} md={12}>
            <UserSelectBox
              name='user'
              label='کاربر'
            />
          </Grid>

          <Grid xs={12} md={12}>
            <QuestionSelectBox
              name='question'
              label='سوال'
            />
          </Grid>

          <Grid xs={12} md={4}>
            <Field.Switch
              name="attempted"
              labelPlacement="start"
              label={
                <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                  پاسخ کاربر
                </Typography>
              }
              sx={{ mx: 0, width: 1, justifyContent: 'space-between' }}
            />
          </Grid>

          <Grid xs={12} md={4}>
            <Field.Switch
              name="correct"
              labelPlacement="start"
              label={
                <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                  پاسخ درست
                </Typography>
              }
              sx={{ mx: 0, width: 1, justifyContent: 'space-between' }}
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
