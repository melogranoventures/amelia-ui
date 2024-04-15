import{_ as W}from"./AmIcon-DV0h6f-U.js";import{f as N,o as l,c as y,j as f,k as b,a as o,g as j,n as F,l as L,p as G,m as M}from"./vue.esm-bundler-tQqZvjHx.js";import{_ as H}from"./_plugin-vue_export-helper-DlAUqK2U.js";import"./iframe-DeEeNuPC.js";import"../sb-preview/runtime.js";const I=a=>(G("data-v-349dd57c"),a=a(),M(),a),J=["disabled"],K={key:0,class:"am-button-option__spinner-container"},P=I(()=>o("svg",{viewBox:"0 0 50 50",class:"am-button-option__spinner"},[o("circle",{class:"am-button-option__spinner__line",cx:"25",cy:"25",r:"22.5"})],-1)),Q=[P],R=I(()=>o("svg",{class:"am-button-option__transition",width:"100%",height:"100%",fill:"none"},[o("g",null,[o("rect",{width:"100%",height:"100%"})])],-1)),T=N({__name:"AmButtonOption",props:{type:{default:"fill"},size:{default:"d"},disabled:{type:Boolean,default:!1},loading:{type:Boolean,default:!1},active:{type:Boolean,default:!1},iconStart:{},iconEnd:{},iconStartCategory:{default:"global"},iconEndCategory:{default:"global"},fullWidth:{type:Boolean,default:!1}},setup(a){const e=a,n=()=>{(document==null?void 0:document.activeElement).blur()},p=t=>{t.preventDefault()};return(t,X)=>{const g=W;return l(),y("button",{class:F(["am-button-option",["am-button-option__type__"+e.type,"am-button-option__size__"+e.size,{"is-active":e.active,"is-loading":e.loading,"is-icon-start":(e.iconStart||t.$slots["icon-start"])&&t.$slots.default,"is-icon-end":e.iconEnd&&t.$slots.default,"is-icon-only":(e.iconStart||e.iconEnd)&&!t.$slots.default}]]),disabled:e.disabled||e.loading,style:L({width:e.fullWidth?"100%":void 0}),onClick:n,onMousedown:p},[t.loading?(l(),y("span",K,Q)):f("",!0),e.iconStart&&!e.loading?(l(),b(g,{key:1,name:e.iconStart,category:e.iconStartCategory,size:"d",class:"am-button-option__icon-start"},null,8,["name","category"])):f("",!0),o("span",null,[j(t.$slots,"default",{},void 0,!0)]),e.iconEnd?(l(),b(g,{key:2,name:e.iconEnd,category:e.iconEndCategory,size:"d",class:"am-button-option__icon-end"},null,8,["name","category"])):f("",!0),R],46,J)}}}),$=H(T,[["__scopeId","data-v-349dd57c"]]);T.__docgenInfo={exportName:"default",displayName:"AmButtonOption",description:"",tags:{},props:[{name:"type",required:!1,type:{name:"union",elements:[{name:'"fill"'},{name:'"border"'},{name:'"ghost"'}]},defaultValue:{func:!1,value:"'fill'"}},{name:"size",required:!1,type:{name:"union",elements:[{name:'"l"'},{name:'"m"'},{name:'"d"'},{name:'"s"'},{name:'"xs"'},{name:'"xxs"'}]},defaultValue:{func:!1,value:"'d'"}},{name:"disabled",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}},{name:"loading",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}},{name:"active",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}},{name:"iconStart",required:!1,type:{name:"string"}},{name:"iconEnd",required:!1,type:{name:"string"}},{name:"iconStartCategory",required:!1,type:{name:"IconCategory"},defaultValue:{func:!1,value:"'global'"}},{name:"iconEndCategory",required:!1,type:{name:"IconCategory"},defaultValue:{func:!1,value:"'global'"}},{name:"fullWidth",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}}],slots:[{name:"default"}],sourceFiles:["/var/www/html/amelia-ui/src/components/button/AmButtonOption.vue"]};const D={type:"fill",size:"d",disabled:!1,loading:!1,active:!1,iconStart:"",iconEnd:"",iconStartCategory:"global",iconEndCategory:"global",fullWidth:!1,default:"Button"},r={title:"Design System/Buttons/AmButtonOption",component:$,tags:["autodocs"],argTypes:{type:{control:"select",options:["fill","border","ghost"]},size:{control:"select",options:["l","m","d","s","xs","xxs"]},disabled:{control:"boolean"},loading:{control:"boolean"},active:{control:"boolean"},iconStart:{control:"text"},iconEnd:{control:"text"},iconStartCategory:{control:"text"},iconEndCategory:{control:"text"},fullWidth:{control:"boolean"}},args:D},U=a=>`<AmButtonOption ${Object.entries(a).filter(([n,p])=>D[n]!==p).map(([n])=>`:${n}="args.${n}"`).join(" ")} v-bind="args">{{args.default}}</AmButtonOption>`,s=()=>({render:a=>({components:{AmButtonOption:$},setup(){return{args:a}},template:U(a)})}),i={render:s().render,args:{...r.args,type:"fill"}},d={render:s().render,args:{...r.args,type:"border"}},c={render:s().render,args:{...r.args,type:"ghost"}},u={render:s().render,args:{...r.args,loading:!0}},m={render:s().render,args:{...r.args,disabled:!0}};var _,h,v;i.parameters={...i.parameters,docs:{...(_=i.parameters)==null?void 0:_.docs,source:{originalSource:`{
  render: baseTemplate().render,
  args: {
    ...meta.args,
    type: 'fill'
  }
}`,...(v=(h=i.parameters)==null?void 0:h.docs)==null?void 0:v.source}}};var S,B,C;d.parameters={...d.parameters,docs:{...(S=d.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: baseTemplate().render,
  args: {
    ...meta.args,
    type: 'border'
  }
}`,...(C=(B=d.parameters)==null?void 0:B.docs)==null?void 0:C.source}}};var E,x,q;c.parameters={...c.parameters,docs:{...(E=c.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: baseTemplate().render,
  args: {
    ...meta.args,
    type: 'ghost'
  }
}`,...(q=(x=c.parameters)==null?void 0:x.docs)==null?void 0:q.source}}};var w,z,V;u.parameters={...u.parameters,docs:{...(w=u.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: baseTemplate('Loading Button').render,
  args: {
    ...meta.args,
    loading: true
  }
}`,...(V=(z=u.parameters)==null?void 0:z.docs)==null?void 0:V.source}}};var A,O,k;m.parameters={...m.parameters,docs:{...(A=m.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: baseTemplate('Disabled Button').render,
  args: {
    ...meta.args,
    disabled: true
  }
}`,...(k=(O=m.parameters)==null?void 0:O.docs)==null?void 0:k.source}}};const ne=["Fill","Border","Ghost","Loading","Disabled"];export{d as Border,m as Disabled,i as Fill,c as Ghost,u as Loading,ne as __namedExportsOrder,r as default};
