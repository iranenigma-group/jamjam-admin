import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { ListView } from './component/listView';


// ----------------------------------------------------------------------

const metadata = {
  title: `لیست اسلایدر ها  - ${CONFIG.site.name}`,
  miniTitle: "اسلایدر"
};

export default function ListPage() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <ListView
        listTitle={metadata?.miniTitle || ""}
      />
    </>
  );
}


