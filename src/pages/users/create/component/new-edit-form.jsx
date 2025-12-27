import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { useMemo, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import { Typography } from '@mui/material';
import Grid from '@mui/material/Unstable_Grid2';
import LoadingButton from '@mui/lab/LoadingButton';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { createUser, updateUser } from 'src/services/user';

import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';



export function NewEditForm({ currentItem, isEdit }) {
  const router = useRouter();

  // ----------------------------------------------------------------------

  const NewUserSchema = zod.object({

    username: zod.string().min(1, { message: 'نام کاربری اجباری است!' }),
    first_name: zod.string().min(1, { message: 'نام اجباری است!' }),
    last_name: zod.string().min(1, { message: 'نام خانوادگی اجباری است!' }),
    email: zod
      .string()
      .min(1, { message: 'ایمیل اجباری است!' })
      .email({ message: 'آدرس ایمیل معتبر نیست!' }),
    password: zod.string().optional(),

  }).superRefine((data, ctx) => {
    if (!isEdit && (!data.password || data.password.length < 8)) {
      ctx.addIssue({
        path: ['password'],
        code: zod.ZodIssueCode.custom,
        message: 'رمز عبور حداقل باید 8 کاراکتر باشد!',
      });
    }
  });

  // ----------------------------------------------------------------------

  const defaultValues = useMemo(
    () => ({
      username: currentItem?.username || '',
      first_name: currentItem?.firstName || '',
      email: currentItem?.email || '',
      last_name: currentItem?.lastName || '',
      password: '',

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
        "email": values.email,
        "username": values.username,
        "password": values.password,
        "firstName": values.first_name,
        "lastName": values.last_name
      }

      if (isEdit) {

        if (values.password === "") {
          delete sendData.password
        }

        await updateUser(currentItem?.id, sendData);

      } else {

        await createUser(sendData);
      }

      reset();
      toast.success(isEdit ? 'کاربر با موفقیت ویرایش شد' : 'کاربر با موفقیت ساخته شد!');
      router.push(paths.dashboard.user.list);
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Grid container spacing={3}>
        <Grid xs={12} md={12}>
          <Card sx={{ p: 3 }}>
            <Box
              rowGap={3}
              columnGap={2}
              display="grid"
              gridTemplateColumns={{
                xs: 'repeat(1, 1fr)',
                sm: 'repeat(2, 1fr)',
              }}
            >
              <Field.Text name="username" label="نام کاربری" />
              <Field.Text name="first_name" label="نام" />
              <Field.Text name="last_name" label="نام خانوادگی" />
              <Field.Text name="email" label="ایمیل"
                inputProps={{
                  autoComplete: 'new-email',
                }}
              />
              <Box>

                <Field.Text name="password" label="رمزعبور" type="password"
                  inputProps={{
                    autoComplete: 'new-password',
                  }}
                />

                {isEdit && (
                  <Typography
                    variant='body2'
                    sx={{
                      fontSize: 12,
                      opacity: .75,
                      mt: 2
                    }}
                  >
                    در صورتی که نمیخواهید رمزعبور تغییر کند این قسمت را خالی بگذارید
                  </Typography>
                )}


              </Box>

            </Box>

            <Stack alignItems="flex-end" sx={{ mt: 3 }}>
              <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
                ذخیره
              </LoadingButton>
            </Stack>
          </Card>
        </Grid>
      </Grid>
    </Form>
  );
}
