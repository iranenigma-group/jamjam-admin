import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { ListView } from './component/listView';


// ----------------------------------------------------------------------

const metadata = { title: `لیست شبکه های اجتماعی - ${CONFIG.site.name}` };

export default function ListPage() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <ListView />
    </>
  );
}


