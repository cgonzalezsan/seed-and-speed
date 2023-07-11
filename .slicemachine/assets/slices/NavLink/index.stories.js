import MyComponent from '../../../../slices/NavLink';

export default {
  title: 'slices/NavLink'
}


export const _Default = () => <MyComponent slice={{"variation":"default","version":"sktwi1xtmkfgx8626","items":[{}],"primary":{"link_label":"handsome","link":{"link_type":"Web","url":"https://prismic.io"}},"id":"_Default","slice_type":"nav_link"}} />
_Default.storyName = ''

export const _Dropdown = () => <MyComponent slice={{"variation":"dropdown","version":"sktwi1xtmkfgx8626","items":[{"link_label":"bear","link":{"link_type":"Web","url":"https://prismic.io"}}],"primary":{"dropdown_label":"week"},"id":"_Dropdown","slice_type":"nav_link"}} />
_Dropdown.storyName = ''

export const _Cta = () => <MyComponent slice={{"variation":"cta","version":"sktwi1xtmkfgx8626","items":[{}],"primary":{"button_label":"speak","button_link":{"link_type":"Web","url":"http://google.com"},"button_style":"Text Button"},"id":"_Cta","slice_type":"nav_link"}} />
_Cta.storyName = ''
