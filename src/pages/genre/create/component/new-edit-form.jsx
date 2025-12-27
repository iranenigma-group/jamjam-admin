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

import { createGenre, updateGenre } from 'src/services/genre';

import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import SelectFileComponent from 'src/components/selectFileModal';



export function NewEditForm({ currentItem, isEdit }) {
  const router = useRouter();

  // ----------------------------------------------------------------------

  const NewUserSchema = zod.object({

    title: zod.string().min(1, { message: 'نام اجباری است!' }),
    slug: zod.string().min(1, { message: 'نام انگلیسی اجباری است!' }),
    ordering: zod.number().min(0, { message: 'ترتیب اجباری است!' }),
    // cover: schemaHelper.file(),

  });

  // ----------------------------------------------------------------------

  const defaultValues = useMemo(
    () => ({
      title: currentItem?.name || '',
      cover: (currentItem?.cover && ({ fileUrl: currentItem?.cover, fileAddressUrl: currentItem?.coverUrl })) || "",
      slug: currentItem?.slug || '',
      ordering: currentItem?.order || '',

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
      console.log({ defaultValues })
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
        "name": values.title,
        "cover": values?.cover?.fileUrl,
        "slug": values?.slug,
        "order": values?.ordering
      }

      if (isEdit) {
        await updateGenre(currentItem?.id, sendData);

      } else {

        await createGenre(sendData);
      }

      reset();
      toast.success(isEdit ? 'ژانر با موفقیت ویرایش شد' : 'ژانر با موفقیت ساخته شد!');
      router.push(paths.dashboard.genre.list);
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Card sx={{ p: 3 }}>
        <Grid container spacing={3}>



          <Grid xs={12} md={12}>
            <Field.Text name="title" label="نام ژانر" />
          </Grid>

          <Grid xs={12} md={12}>
            <Field.Text name="slug" label="نام انگلیسی بدون فاصله" />
          </Grid>

          <Grid xs={12} md={12}>
            <Field.Text name="ordering" label="ترتیب" type="number" />
          </Grid>

          <Grid xs={12} md={3} alignSelf="center">
            <Typography>کاور(500x281)</Typography>
          </Grid>

          <Grid xs={12} md={6}>
            <SelectFileComponent
              name="cover"
              width="100%"
              cardSx={{
                aspectRatio: "500 / 281"
              }}
              boxHeight='100%'
              label='انتخاب عکس'
            />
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
