import MyComponent from '../../../../slices/HeaderLink';

export default {
  title: 'slices/HeaderLink'
}


export const _Default = () => <MyComponent slice={{"variation":"default","version":"sktwi1xtmkfgx8626","items":[{}],"primary":{"label":"suddenly","link":{"link_type":"Web","url":"https://slicemachine.dev"}},"id":"_Default","slice_type":"header_link"}} />
_Default.storyName = ''

export const _Dropdown = () => <MyComponent slice={{"variation":"dropdown","version":"sktwi1xtmkfgx8626","items":[{"label":"question","link":{"link_type":"Web","url":"http://google.com"}}],"primary":{"label":"clothes"},"id":"_Dropdown","slice_type":"header_link"}} />
_Dropdown.storyName = ''

export const _Logo = () => <MyComponent slice={{"variation":"logo","version":"sktwi1xtmkfgx8626","items":[{}],"primary":{"link":{"link_type":"Web","url":"http://twitter.com"},"logo":{"dimensions":{"width":5616,"height":3744},"alt":null,"copyright":null,"url":"https://images.unsplash.com/photo-1515378791036-0648a3ef77b2"}},"id":"_Logo","slice_type":"header_link"}} />
_Logo.storyName = ''

export const _Button = () => <MyComponent slice={{"variation":"button","version":"sktwi1xtmkfgx8626","items":[{}],"primary":{"label":"material","style":"Outline","function":"Request a Quote"},"id":"_Button","slice_type":"header_link"}} />
_Button.storyName = ''
