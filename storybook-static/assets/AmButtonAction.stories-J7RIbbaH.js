import{_ as H}from"./AmIcon-DV0h6f-U.js";import{f as J,o as i,c as b,j as y,k as S,a as s,g as K,n as Q,l as R,p as U,m as X}from"./vue.esm-bundler-tQqZvjHx.js";import{_ as Y}from"./_plugin-vue_export-helper-DlAUqK2U.js";import"./iframe-DeEeNuPC.js";import"../sb-preview/runtime.js";const O=a=>(U("data-v-f2908d83"),a=a(),X(),a),Z=["disabled"],ee={key:0,class:"am-button-action__spinner-container"},ae=O(()=>s("svg",{viewBox:"0 0 50 50",class:"am-button-action__spinner"},[s("circle",{class:"am-button-action__spinner__line",cx:"25",cy:"25",r:"22.5"})],-1)),ne=[ae],re=O(()=>s("svg",{class:"am-button-action__transition",width:"100%",height:"100%",fill:"none"},[s("g",null,[s("rect",{width:"100%",height:"100%"})])],-1)),P=J({__name:"AmButtonAction",props:{priority:{default:"primary"},type:{default:"fill"},size:{default:"d"},disabled:{type:Boolean,default:!1},loading:{type:Boolean,default:!1},iconStart:{},iconEnd:{},iconStartCategory:{default:"global"},iconEndCategory:{default:"global"},fullWidth:{type:Boolean,default:!1}},setup(a){const e=a,o=()=>{(document==null?void 0:document.activeElement).blur()},f=n=>{n.preventDefault()};return(n,oe)=>{const _=H;return i(),b("button",{class:Q(["am-button-action",["am-button-action__priority__"+e.priority,"am-button-action__type__"+e.type,"am-button-action__size__"+e.size,{"is-loading":e.loading,"is-icon-start":e.iconStart&&n.$slots.default,"is-icon-end":e.iconEnd&&n.$slots.default,"is-icon-only":(e.iconStart||e.iconEnd)&&!n.$slots.default}]]),disabled:e.disabled||e.loading,style:R({width:e.fullWidth?"100%":void 0}),onClick:o,onMousedown:f},[n.loading?(i(),b("span",ee,ne)):y("",!0),e.iconStart&&!e.loading?(i(),S(_,{key:1,name:e.iconStart,category:e.iconStartCategory,size:"d",class:"am-button-action__icon-start"},null,8,["name","category"])):y("",!0),s("span",null,[K(n.$slots,"default",{},void 0,!0)]),e.iconEnd?(i(),S(_,{key:2,name:e.iconEnd,category:e.iconEndCategory,size:"d",class:"am-button-action__icon-end"},null,8,["name","category"])):y("",!0),re],46,Z)}}}),F=Y(P,[["__scopeId","data-v-f2908d83"]]);P.__docgenInfo={exportName:"default",displayName:"AmButtonAction",description:"",tags:{},props:[{name:"priority",required:!1,type:{name:"union",elements:[{name:'"primary"'},{name:'"secondary"'},{name:'"success"'},{name:'"warning"'},{name:'"danger"'},{name:'"white"'}]},defaultValue:{func:!1,value:"'primary'"}},{name:"type",required:!1,type:{name:"union",elements:[{name:'"fill"'},{name:'"border"'},{name:'"ghost"'}]},defaultValue:{func:!1,value:"'fill'"}},{name:"size",required:!1,type:{name:"union",elements:[{name:'"l"'},{name:'"m"'},{name:'"d"'},{name:'"s"'},{name:'"xs"'},{name:'"xxs"'}]},defaultValue:{func:!1,value:"'d'"}},{name:"disabled",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}},{name:"loading",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}},{name:"iconStart",required:!1,type:{name:"string"}},{name:"iconEnd",required:!1,type:{name:"string"}},{name:"iconStartCategory",required:!1,type:{name:"IconCategory"},defaultValue:{func:!1,value:"'global'"}},{name:"iconEndCategory",required:!1,type:{name:"IconCategory"},defaultValue:{func:!1,value:"'global'"}},{name:"fullWidth",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}}],slots:[{name:"default"}],sourceFiles:["/var/www/html/amelia-ui/src/components/button/AmButtonAction.vue"]};const G={priority:"primary",type:"fill",size:"d",disabled:!1,loading:!1,iconStart:"",iconEnd:"",iconStartCategory:"global",iconEndCategory:"global",fullWidth:!1,default:"Button"},r={title:"Design System/Buttons/AmButtonAction",component:F,tags:["autodocs"],argTypes:{priority:{control:"select",options:["primary","secondary","success","warning","danger","white"]},type:{control:"select",options:["fill","border","ghost"]},size:{control:"select",options:["l","m","d","s","xs","xxs"]},disabled:{control:"boolean"},loading:{control:"boolean"},iconStart:{control:"text"},iconEnd:{control:"text"},iconStartCategory:{control:"text"},iconEndCategory:{control:"text"},fullWidth:{control:"boolean"}},args:G},te=a=>`<AmButtonAction ${Object.entries(a).filter(([o,f])=>G[o]!==f).map(([o])=>`:${o}="args.${o}"`).join(" ")} v-bind=args>{{args.default}}</AmButtonAction>`,t=()=>({render:a=>({components:{AmButtonAction:F},setup(){return{args:a}},template:te(a)})}),l={render:t().render,args:{...r.args,priority:"primary"}},c={render:t().render,args:{...r.args,priority:"secondary"}},d={render:t().render,args:{...r.args,priority:"success"}},m={render:t().render,args:{...r.args,priority:"warning"}},u={render:t().render,args:{...r.args,priority:"danger"}},p={render:t().render,args:{...r.args,loading:!0}},g={render:t().render,args:{...r.args,disabled:!0}};var h,v,B;l.parameters={...l.parameters,docs:{...(h=l.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: baseTemplate().render,
  args: {
    ...meta.args,
    priority: 'primary'
  }
}`,...(B=(v=l.parameters)==null?void 0:v.docs)==null?void 0:B.source}}};var C,w,A;c.parameters={...c.parameters,docs:{...(C=c.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: baseTemplate().render,
  args: {
    ...meta.args,
    priority: 'secondary'
  }
}`,...(A=(w=c.parameters)==null?void 0:w.docs)==null?void 0:A.source}}};var E,x,q;d.parameters={...d.parameters,docs:{...(E=d.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: baseTemplate().render,
  args: {
    ...meta.args,
    priority: 'success'
  }
}`,...(q=(x=d.parameters)==null?void 0:x.docs)==null?void 0:q.source}}};var z,T,V;m.parameters={...m.parameters,docs:{...(z=m.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: baseTemplate().render,
  args: {
    ...meta.args,
    priority: 'warning'
  }
}`,...(V=(T=m.parameters)==null?void 0:T.docs)==null?void 0:V.source}}};var k,I,D;u.parameters={...u.parameters,docs:{...(k=u.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: baseTemplate().render,
  args: {
    ...meta.args,
    priority: 'danger'
  }
}`,...(D=(I=u.parameters)==null?void 0:I.docs)==null?void 0:D.source}}};var W,$,N;p.parameters={...p.parameters,docs:{...(W=p.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: baseTemplate().render,
  args: {
    ...meta.args,
    loading: true
  }
}`,...(N=($=p.parameters)==null?void 0:$.docs)==null?void 0:N.source}}};var j,L,M;g.parameters={...g.parameters,docs:{...(j=g.parameters)==null?void 0:j.docs,source:{originalSource:`{
  render: baseTemplate().render,
  args: {
    ...meta.args,
    disabled: true
  }
}`,...(M=(L=g.parameters)==null?void 0:L.docs)==null?void 0:M.source}}};const me=["Primary","Secondary","Success","Warning","Danger","Loading","Disabled"];export{u as Danger,g as Disabled,p as Loading,l as Primary,c as Secondary,d as Success,m as Warning,me as __namedExportsOrder,r as default};
