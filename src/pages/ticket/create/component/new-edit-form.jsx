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

import { createTicket, updateTicket } from 'src/services/ticket';

import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import UserSelectBox, { userConvertDataToValue } from 'src/components/user/selectBox';
import VideoSelectBox, { videoConvertDataToValue } from 'src/components/videos/selectBox';



export function NewEditForm({ currentItem, isEdit }) {
  const router = useRouter();

  // ----------------------------------------------------------------------

  const NewUserSchema = zod.object({

    title: zod.string().min(1, { message: 'عنوان اجباری است!' }),
    issueDescription: zod.string().min(1, { message: 'متن شرح موضوع اجباری است!' }),
    program: zod.object({
      label: zod.string().min(1, { message: 'برنامه اجباری است!' }),
      value: zod.number().min(1, { message: 'برنامه اجباری است!' }),
    }, { message: 'برنامه اجباری است!' }),
    user: zod.object({
      label: zod.string().min(1, { message: 'کاربر اجباری است!' }),
      value: zod.number().min(1, { message: 'کاربر اجباری است!' }),
    }, { message: 'کاربر اجباری است!' }),

    completedStatus: zod.boolean(),

  });

  // ----------------------------------------------------------------------

  const defaultValues = useMemo(
    () => ({
      title: currentItem?.title || "",
      ticketId: currentItem?.ticketId || currentItem?.id || '',
      issueDescription: currentItem?.issueDescription || "",
      program: currentItem?.program && videoConvertDataToValue(currentItem?.program) || null,
      user: currentItem?.user && userConvertDataToValue(currentItem?.user) || null,
      completedStatus: currentItem?.completedStatus || false,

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
        "issueDescription": values.issueDescription,
        "completedStatus": values?.completedStatus,
        "programId": values.program?.value,
        "userId": values.user?.value,
      }

      if (isEdit) {

        sendData.ticketId = currentItem?.id;


        await updateTicket(currentItem?.id, sendData);

      } else {

        await createTicket(sendData);
      }

      reset();
      toast.success(isEdit ? 'تیکت با موفقیت ویرایش شد' : 'تیکت با موفقیت ساخته شد!');
      router.push(paths.dashboard.ticket.list);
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

          <Grid xs={12} md={12}>
            <Field.Text name="issueDescription" label="شرح موضوع" multiline rows={4} />
          </Grid>

          <Grid xs={12} md={12}>
            <UserSelectBox
              name='user'
              label='کاربر'
            />
          </Grid>

          <Grid xs={12} md={12}>
            <VideoSelectBox
              name='program'
              label='برنامه'
            />
          </Grid>

          <Grid xs={12} md={4}>
            <Field.Switch
              name="completedStatus"
              labelPlacement="start"
              label={
                <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                  تیکت بسته شود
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
