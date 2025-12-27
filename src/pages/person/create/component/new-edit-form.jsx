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

import { createPerson, updatePerson } from 'src/services/person';

import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';



export function NewEditForm({ currentItem, isEdit }) {
  const router = useRouter();

  // ----------------------------------------------------------------------

  const NewUserSchema = zod.object({

    name: zod.string().min(1, { message: 'نام اجباری است!' }),

  });

  // ----------------------------------------------------------------------

  const defaultValues = useMemo(
    () => ({
      name: currentItem?.name || '',
      body: currentItem?.body || '',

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
        "name": values.name,
        "body": values.body || "",
      }

      if (isEdit) {
        await updatePerson(currentItem?.id, sendData);

      } else {

        await createPerson(sendData);
      }

      reset();
      toast.success(isEdit ? 'شخص با موفقیت ویرایش شد' : 'شخص با موفقیت ساخته شد!');
      router.push(paths.dashboard.person.list);
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Card sx={{ p: 3 }}>
        <Grid container spacing={3}>



          <Grid xs={12} md={12}>
            <Field.Text name="name" label="نام شخص" />
          </Grid>

          <Grid xs={12} md={12}>
            <Field.Text name="body" label="محتوا برجسته" multiline rows={4} helperText="این بخش اختیاری است" />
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
