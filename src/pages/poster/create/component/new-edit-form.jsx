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

import { createPoster, updatePoster } from 'src/services/poster';

import { toast } from 'src/components/snackbar';
import { Form } from 'src/components/hook-form';
import SelectFileComponent from 'src/components/selectFileModal';




export function NewEditForm({ currentItem, isEdit }) {
  const router = useRouter();

  // ----------------------------------------------------------------------

  const NewUserSchema = zod.object({

    // link: zod.string().min(1, { message: 'لینک شبکه اجتماعی اجباری است!' }),
    // name: zod.string().min(1, { message: 'نام شبکه اجتماعی اجباری است!' }),
    // picture: zod.string().min(1, { message: 'عکس شبکه اجتماعی اجباری است!' }),


  });

  // ----------------------------------------------------------------------

  const defaultValues = useMemo(
    () => ({
      // link: currentItem?.link || '',
      // name: currentItem?.name || '',
      fileUrl: currentItem?.fileUrl && ({ fileUrl: currentItem?.fileUrl, fileAddressUrl: currentItem?.fileUrlUrl }) || '',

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
    setValue,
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

      console.log({ values })

      const sendData = {
        "fileUrl": values?.fileUrl?.fileUrl,
        "active": true,
      }

      if (isEdit) {
        await updatePoster(currentItem?.id, sendData);

      } else {

        await createPoster(sendData);
      }

      reset();
      toast.success(isEdit ? 'پوستر با موفقیت ویرایش شد' : 'پوستر با موفقیت ساخته شد!');
      router.push(paths.dashboard.poster.list);
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Card sx={{ p: 3 }}>
        <Grid container spacing={3}>
          <Grid xs={12} md={12}>
            <SelectFileComponent
              name="fileUrl"
              width="100%"
              label='انتخاب عکس'
            />

          </Grid>
        </Grid>
        <Stack alignItems="flex-end" sx={{ mt: 3 }}>
          <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
            ذخیره
          </LoadingButton>
        </Stack>
      </Card>
    </Form>
  );
}
