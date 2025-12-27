import { Helmet } from 'react-helmet-async';
import { useState, useEffect, useCallback } from 'react';

import { useParams } from 'src/routes/hooks';

import { CONFIG } from 'src/config-global';
import { DashboardContent } from 'src/layouts/dashboard';
import { getContactUsDetail } from 'src/services/contactUs';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { NewEditForm } from './component/new-edit-form'


// ----------------------------------------------------------------------


export default function CreatePage() {

  const { id } = useParams();

  const formTitle = `${id ? "نمایش" : "نمایش"} تماس با ما `

  const metadata = { title: `${formTitle} - ${CONFIG.site.name}` };

  const [ItemData, setItemData] = useState({})
  const [LoadingData, setLoadingData] = useState(false)


  const handleGetData = useCallback(async () => {

    if (!id) return;

    try {

      setLoadingData(true)

      const { data } = await getContactUsDetail(id)
      setItemData(data)

    } catch (error) {

      console.log(error)

    } finally {
      setLoadingData(false)
    }

  }, [id])

  useEffect(() => { handleGetData() }, [handleGetData])


  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <DashboardContent>
        <CustomBreadcrumbs
          heading={formTitle}
          sx={{ mb: { xs: 3, md: 5 } }}
        />

        <NewEditForm
          currentItem={ItemData}
          isEdit={!!id}
        />
      </DashboardContent>
    </>
  );
}
