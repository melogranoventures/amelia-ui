import{_ as $}from"./AmIcon-DV0h6f-U.js";import"./iframe-DeEeNuPC.js";import"../sb-preview/runtime.js";import"./vue.esm-bundler-tQqZvjHx.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";const I={name:"home",category:"global",type:"fill",color:"#174275",size:"d"},n={title:"Design System/Icons/AmIcon",component:$,tags:["autodocs"],argTypes:{category:{control:"select",options:["global","arrows","online-channels","payment-methods","flags"]},name:{control:"text"},type:{control:"select",options:["fill","linear","line","outline"]},size:{control:"select",options:["l","d","s","xs","xxs"]}},args:I,parameters:{docs:{description:{component:`
  **Adding New Icons:**
  1. Export the "Large" icon size and add it to the appropriate folder in assets/icons/{appropriate_folder}.
  2. Update the assets/data/iconNames.json file with the new icon name under the correct category and type.
  For example, if you're adding a new global fill icon called "example-icon", add it to assets/icons/global/fill/ and include "example-icon" in the array under global.fill in iconNames.json.
        `}}}},j=e=>`<AmIcon ${Object.entries(e).filter(([r,a])=>r!=="name"&&r!=="color"&&I[r]!==a).map(([r,a])=>`:${r}="${typeof a=="boolean"?a:`'${a}'`}"`).concat([e.name?`name="${e.name}"`:"",e.color?`:color="'${e.color}'"`:""]).filter(Boolean).join(" ")} v-bind=args />`,o=()=>({render:e=>({components:{AmIcon:$},setup(){return{args:e}},template:j(e)})}),s={render:o().render,args:{...n.args,name:"cart"}},t={render:o().render,args:{...n.args,name:"arrow-round-up",category:"arrows"}},c={render:o().render,args:{...n.args,name:"instagram",category:"online-channels"}},l={render:o().render,args:{...n.args,name:"paypal",category:"payment-methods"}},m={render:o().render,args:{...n.args,name:"srb",category:"flags"}};var p,d,i;s.parameters={...s.parameters,docs:{...(p=s.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: baseTemplate().render,
  args: {
    ...meta.args,
    name: 'cart'
  }
}`,...(i=(d=s.parameters)==null?void 0:d.docs)==null?void 0:i.source}}};var g,u,y;t.parameters={...t.parameters,docs:{...(g=t.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: baseTemplate().render,
  args: {
    ...meta.args,
    name: 'arrow-round-up',
    category: 'arrows'
  }
}`,...(y=(u=t.parameters)==null?void 0:u.docs)==null?void 0:y.source}}};var b,f,h;c.parameters={...c.parameters,docs:{...(b=c.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: baseTemplate().render,
  args: {
    ...meta.args,
    name: 'instagram',
    category: 'online-channels'
  }
}`,...(h=(f=c.parameters)==null?void 0:f.docs)==null?void 0:h.source}}};var w,x,S;l.parameters={...l.parameters,docs:{...(w=l.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: baseTemplate().render,
  args: {
    ...meta.args,
    name: 'paypal',
    category: 'payment-methods'
  }
}`,...(S=(x=l.parameters)==null?void 0:x.docs)==null?void 0:S.source}}};var T,_,A;m.parameters={...m.parameters,docs:{...(T=m.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: baseTemplate().render,
  args: {
    ...meta.args,
    name: 'srb',
    category: 'flags'
  }
}`,...(A=(_=m.parameters)==null?void 0:_.docs)==null?void 0:A.source}}};const G=["Global","Arrow","OnlineChannel","PaymentMethods","Flag"];export{t as Arrow,m as Flag,s as Global,c as OnlineChannel,l as PaymentMethods,G as __namedExportsOrder,n as default};
