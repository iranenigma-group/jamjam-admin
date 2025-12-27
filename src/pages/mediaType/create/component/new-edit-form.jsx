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

import { createMediaType, updateMediaType } from 'src/services/mediaType';

import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import SelectFileComponent from 'src/components/selectFileModal';



export function NewEditForm({ currentItem, isEdit }) {
  const router = useRouter();

  // ----------------------------------------------------------------------

  const NewUserSchema = zod.object({

    title: zod.string().min(1, { message: 'نام اجباری است!' }),
    slug: zod.string().min(1, { message: 'اسلاگ اجباری است!' }),
    ordering: zod.number().min(0, { message: 'ترتیب اجباری است!' }),
    homepage: zod.boolean(),
    // cover: schemaHelper.file(),

  });

  // ----------------------------------------------------------------------

  const defaultValues = useMemo(
    () => ({
      title: currentItem?.title || '',
      cover: (currentItem?.cover && ({ fileUrl: currentItem?.cover, fileAddressUrl: currentItem?.coverUrl })) || '',
      homepage: currentItem?.homepage || false,
      slug: currentItem?.slug || '',
      ordering: currentItem?.ordering || '',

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
        "title": values?.title,
        "cover": values?.cover?.fileUrl,
        "homepage": values?.homepage,
        "slug": values?.slug,
        "ordering": values?.ordering
      }

      if (isEdit) {
        await updateMediaType(currentItem?.id, sendData);

      } else {

        await createMediaType(sendData);
      }

      reset();
      toast.success(isEdit ? 'دسته بندی با موفقیت ویرایش شد' : 'دسته بندی با موفقیت ساخته شد!');
      router.push(paths.dashboard.mediaType.list);
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Card sx={{ p: 3 }}>
        <Grid container spacing={3}>



          <Grid xs={12} md={12}>
            <Field.Text name="title" label="نام دسته بندی" />
          </Grid>

          <Grid xs={12} md={3} alignSelf="center">
            <Typography sx={{ fonsize: 12 }}>کاور</Typography>
          </Grid>

          <Grid xs={12} md={6}>
            <SelectFileComponent
              name="cover"
              width="100%"
              cardSx={{
                aspectRatio: "16 / 9"
              }}
              boxHeight='100%'
              label='کاور'
            />
          </Grid>

          <Grid xs={12} md={12}>
            <Field.Text name="slug" label="اسلاگ(به صورت انگلیسی و بدون فاصله)" />
          </Grid>

          <Grid xs={12} md={12}>
            <Field.Text name="ordering" label="ترتیب" type="number" />
          </Grid>

          <Grid xs={12} md={4}>
            <Field.Switch
              name="homepage"
              labelPlacement="start"
              label={
                <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                  نمایش در صفحه اصلی
                </Typography>
              }
              sx={{ mx: 0, width: 1, justifyContent: 'space-between' }}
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
