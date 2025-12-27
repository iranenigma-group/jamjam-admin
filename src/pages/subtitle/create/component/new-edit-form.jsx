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

import { createSubtitle, updateSubtitle } from 'src/services/subtitle';

import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import SelectFileComponent from 'src/components/selectFileModal';
import ObjectSelectBox, { ObjectsConvertDataToValue } from 'src/components/video/selectBox';



export function NewEditForm({ currentItem, isEdit }) {
  const router = useRouter();

  // ----------------------------------------------------------------------

  const NewUserSchema = zod.object({

    language: zod.string().min(1, { message: 'زبان اجباری است!' }),
    content: zod.object({
      label: zod.string().min(1, { message: 'محتوا اجباری است!' }),
      value: zod.number().min(1, { message: 'محتوا اجباری است!' }),
    }, { message: 'محتوا اجباری است!' }),

  });

  // ----------------------------------------------------------------------

  const defaultValues = useMemo(
    () => ({
      language: currentItem?.language || '',
      file: (currentItem?.file && ({ fileUrl: currentItem?.file, fileAddressUrl: currentItem?.fileUrl })) || "",
      content: currentItem?.object && ObjectsConvertDataToValue(currentItem?.object) || null,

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
        "language": values.language,
        "file": values?.file?.fileUrl,
        "objectId": values.content?.value
      }

      if (isEdit) {
        await updateSubtitle(currentItem?.id, sendData);

      } else {

        await createSubtitle(sendData);
      }

      reset();
      toast.success(isEdit ? 'زیرنویس با موفقیت ویرایش شد' : 'زیرنویس با موفقیت ساخته شد!');
      router.push(paths.dashboard.subtitle.list);
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Card sx={{ p: 3 }}>
        <Grid container spacing={3}>



          <Grid xs={12} md={12}>
            <Field.Text name="language" label="زبان" />
          </Grid>

          <Grid xs={12} md={12}>
            <ObjectSelectBox
              name='content'
              label='محتوا'
            />
          </Grid>

          <Grid xs={12} md={12}>
            <SelectFileComponent
              name="file"
              width="100%"
              // cardSx={{
              //   aspectRatio: "16 / 9"
              // }}
              // boxHeight='100%'
              label='زیرنویس'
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
