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

import { createSeason, updateSeason } from 'src/services/season';

import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';



export function NewEditForm({ currentItem, isEdit }) {
  const router = useRouter();

  // ----------------------------------------------------------------------

  const NewUserSchema = zod.object({

    name: zod.string().min(1, { message: 'نام اجباری است!' }),
    number: zod.number().min(0, { message: 'عدد فصل اجباری است!' }),

  });

  // ----------------------------------------------------------------------

  const defaultValues = useMemo(
    () => ({
      name: currentItem?.name || '',
      number: currentItem?.number || '',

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
        "number": values.number,
      }

      if (isEdit) {
        await updateSeason(currentItem?.id, sendData);

      } else {

        await createSeason(sendData);
      }

      reset();
      toast.success(isEdit ? 'فصل با موفقیت ویرایش شد' : 'فصل با موفقیت ساخته شد!');
      router.push(paths.dashboard.season.list);
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Card sx={{ p: 3 }}>
        <Grid container spacing={3}>



          <Grid xs={12} md={12}>
            <Field.Text name="name" label="نام فصل" />
          </Grid>

          <Grid xs={12} md={12}>
            <Field.Text name="number" label="عدد فصل" type="number" />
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
