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

import { createAd, updateAd } from 'src/services/ads';

import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import SelectFileComponent from 'src/components/selectFileModal';
import ObjectSelectBox, { ObjectsConvertDataToValue } from 'src/components/video/selectBox';



export function NewEditForm({ currentItem, isEdit }) {
  const router = useRouter();

  // ----------------------------------------------------------------------

  const NewUserSchema = zod.object({

    // adStart: schemaHelper.file(),
    // adEnd: schemaHelper.file(),
    count: zod.number().nullable(),
    video: zod.object({
      label: zod.string().min(1, { message: 'محتوا اجباری است!' }),
      value: zod.number().min(1, { message: 'محتوا اجباری است!' }),
    }, { message: 'محتوا اجباری است!' }),

  });

  // ----------------------------------------------------------------------

  const defaultValues = useMemo(
    () => ({
      adStart: (currentItem?.adStart && ({ fileAddressUrl: currentItem?.adStartUrl, fileUrl: currentItem?.adStart })) || '',
      adEnd: (currentItem?.adEnd && ({ fileAddressUrl: currentItem?.adEndUrl, fileUrl: currentItem?.adEnd })) || '',
      video: currentItem?.object && ObjectsConvertDataToValue(currentItem?.object) || null,
      count: currentItem?.count || 0,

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
        "adStart": values.adStart?.fileUrl,
        "adEnd": values.adEnd?.fileUrl,
        "count": values?.count,
        "objectId": values?.video?.value
      }

      if (isEdit) {
        await updateAd(currentItem?.id, sendData);

      } else {

        await createAd(sendData);
      }

      reset();
      toast.success(isEdit ? 'تبلیغ با موفقیت ویرایش شد' : 'تبلیغ با موفقیت ساخته شد!');
      router.push(paths.dashboard.ads.list);
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Card sx={{ p: 3 }}>
        <Grid container spacing={3}>



          <Grid xs={12} md={12} container>

            <Grid xs={12} md={3} alignSelf="center">
              <Typography>تبلیغ ابتدایی</Typography>
            </Grid>

            <Grid xs={12} md={6}>
              <SelectFileComponent
                name="adStart"
                width="100%"
                cardSx={{
                  aspectRatio: "1920 / 1080"
                }}
                boxHeight='100%'
                label='انتخاب تبلیغ'
              />
            </Grid>

          </Grid>



          <Grid xs={12} md={3} alignSelf="center">
            <Typography>تبلیغ پایانی</Typography>
          </Grid>



          <Grid xs={12} md={6}>
            <SelectFileComponent
              name="adEnd"
              width="100%"
              cardSx={{
                aspectRatio: "1920 / 1080"
              }}
              boxHeight='100%'
              label='انتخاب تبلیغ'
            />
          </Grid>


          <Grid xs={12} md={12}>
            <ObjectSelectBox
              name='video'
              label='ویدیو'
            />
          </Grid>


          <Grid xs={12} md={12}>
            <Field.Text name="count" label="تعداد" type="number" />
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
