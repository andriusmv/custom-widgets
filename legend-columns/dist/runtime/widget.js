System.register(["jimu-core","jimu-arcgis","jimu-ui"],(function(e,t){var i={},o={},s={};return{setters:[function(e){i.BaseVersionManager=e.BaseVersionManager,i.DataSourceComponent=e.DataSourceComponent,i.DataSourceTypes=e.DataSourceTypes,i.React=e.React,i.ReactResizeDetector=e.ReactResizeDetector,i.css=e.css,i.jsx=e.jsx},function(e){o.JimuMapViewComponent=e.JimuMapViewComponent,o.loadArcGISJSAPIModules=e.loadArcGISJSAPIModules},function(e){s.FillType=e.FillType,s.WidgetPlaceholder=e.WidgetPlaceholder,s.styleUtils=e.styleUtils}],execute:function(){e((()=>{var e={4293:e=>{e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20"><path fill="#000" fill-rule="evenodd" d="M3 5 1.5 2 0 5zm16.318-2c.377 0 .682.224.682.5s-.305.5-.682.5H5.682C5.305 4 5 3.776 5 3.5s.305-.5.682-.5zM20 9.5c0-.276-.305-.5-.682-.5H5.682C5.305 9 5 9.224 5 9.5s.305.5.682.5h13.636c.377 0 .682-.224.682-.5m0 6c0-.276-.305-.5-.682-.5H5.682c-.377 0-.682.224-.682.5s.305.5.682.5h13.636c.377 0 .682-.224.682-.5m-17 0a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0M3 8v3H0V8z" clip-rule="evenodd"></path></svg>'},2686:e=>{"use strict";e.exports=o},9244:e=>{"use strict";e.exports=i},4321:e=>{"use strict";e.exports=s}},t={};function l(i){var o=t[i];if(void 0!==o)return o.exports;var s=t[i]={exports:{}};return e[i](s,s.exports,l),s.exports}l.n=e=>{var t=e&&e.__esModule?()=>e.default:()=>e;return l.d(t,{a:t}),t},l.d=(e,t)=>{for(var i in t)l.o(t,i)&&!l.o(e,i)&&Object.defineProperty(e,i,{enumerable:!0,get:t[i]})},l.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),l.r=e=>{"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},l.p="";var r={};return l.p=window.jimuConfig.baseUrl,(()=>{"use strict";l.r(r),l.d(r,{LoadStatus:()=>u,__set_webpack_public_path__:()=>v,default:()=>g});var e=l(9244),t=l(2686),i=l(4321);function o(t,o){var s,l,r,n,a,d,c;const u=i.styleUtils.toCSSStyle({background:o.background});delete u.backgroundColor;const h=o.fontColor||(null===(r=null===(l=null===(s=t.arcgis.widgets.legend.variants)||void 0===s?void 0:s.default)||void 0===l?void 0:l.root)||void 0===r?void 0:r.color),p=(null===(n=o.background)||void 0===n?void 0:n.color)||t.sys.color.surface.paper,g=t.sys.color.surface.paper;return e.css`
    overflow: auto;
    .widget-legend {
      width: 100%;
      height: 100%;
      min-height: 32px;
      /*background-color: ${null===(c=null===(d=null===(a=t.arcgis.widgets.legend.variants)||void 0===a?void 0:a.card)||void 0===d?void 0:d.root)||void 0===c?void 0:c.bg};*/
      background-color: ${p};
      position: relative;
      ${u}
      --calcite-color-text-2: ${h};

      .esri-legend {
        background-color: transparent;
        color: ${h};
        height: 100%;
        .esri-legend--card {
          .esri-legend--card__carousel {
            height: 100%;
            width: 100%;
            max-height: unset;
          }
        }
      }

      .esri-legend.esri-widget.esri-widget--panel {
        .esri-legend__layer {
          overflow-x: hidden;
        }
      }

      .esri-legend--card {
        background-color: transparent;
        color: ${h};
        height: 100%;
      }

      .esri-legend--card.esri-legend--stacked{
      /*
        position: absolute;
        height: 100%;
        width: 100%;
      */
        flex-direction: column;
        justify-content: space-between;
      }

      .esri-legend--card__section {
        width: 100%;
        height: unset;
        margin-bottom: 32px;
      }

      .esri-legend--card__carousel-indicator-container {
        order: 1;
        color: ${h};
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        width: 100%;
      }

      .esri-legend--card__service-caption-container {
        color: ${h};
      }

      .esri-legend--card.esri-widget{
        background-color: ${g};
      }

      /* .esri-legend {
        background-color: ${t.ref.palette.neutral[200]};
        color: ${t.ref.palette.black}
      }

      .esri-widget__heading {
        color: ${t.ref.palette.black};
      }

      .esri-legend--card.esri-widget{
        background-color: ${t.ref.palette.neutral[400]};
        color: ${t.ref.palette.black}
      }

      .esri-legend--card__section {
        width: 100%;
        background-color: ${t.ref.palette.neutral[200]};
        color: ${t.ref.palette.black}
      }

      .esri-legend--card__carousel-indicator-container {
        background-color: ${t.ref.palette.neutral[400]};
      }

      .esri-legend--card__service {
        width: 100%;
      }

      .esri-legend--card__service-caption-container {
        background-color: ${t.ref.palette.neutral[400]};
        color: ${t.ref.palette.black};
      } */

      /*
      .esri-legend--card__carousel-indicator {
        background-color: ${t.ref.palette.neutral[1200]};
      }
      */
    }
  `}const s="Legend";var n=l(4293),a=l.n(n);class d extends e.BaseVersionManager{constructor(){super(...arguments),this.versions=[{version:"1.17.0",description:"Update respectLayerDefinitionExp option",upgrader:e=>e.set("respectLayerDefinitionExp",!1)}]}}const c=new d;var u,h=function(e,t,i,o){return new(i||(i=Promise))((function(s,l){function r(e){try{a(o.next(e))}catch(e){l(e)}}function n(e){try{a(o.throw(e))}catch(e){l(e)}}function a(e){var t;e.done?s(e.value):(t=e.value,t instanceof i?t:new i((function(e){e(t)}))).then(r,n)}a((o=o.apply(e,t||[])).next())}))};!function(e){e.Pending="Pending",e.Fulfilled="Fulfilled",e.Rejected="Rejected"}(u||(u={}));class p extends e.React.PureComponent{constructor(i){super(i),this.watchHandles=[],this.legendWrapperRef=e.React.createRef(),this.mapContainerRef=e.React.createRef(),this.createWebMapView=(e,t,i)=>{this.destroyView();const o={map:this.dataSource.map,container:this.mapContainerRef.current};this.mapView=new e(o),this.mapView.when((()=>t(this.mapView)),(e=>i(e)))},this.createSceneView=(e,t,i)=>{this.destroyView();const o={map:this.dataSource.map,container:this.mapContainerRef.current};this.sceneView=new e(o),this.sceneView.when((()=>t(this.sceneView)),(e=>i(e)))},this.loadViewModules=i=>h(this,void 0,void 0,(function*(){return i.type===e.DataSourceTypes.WebMap?(this.MapView||([this.MapView]=yield(0,t.loadArcGISJSAPIModules)(["esri/views/MapView"])),this.MapView):i.type===e.DataSourceTypes.WebScene?(this.SceneView||([this.SceneView]=yield(0,t.loadArcGISJSAPIModules)(["esri/views/SceneView"])),this.SceneView):Promise.reject(new Error(null))})),this.loadLegendModules=()=>h(this,void 0,void 0,(function*(){if(!this.symbolUtils||!this.reactiveUtils){const[e,i]=yield(0,t.loadArcGISJSAPIModules)(["esri/symbols/support/symbolUtils","esri/core/reactiveUtils"]);this.symbolUtils=e,this.reactiveUtils=i}})),this.removeWatchers=()=>{this.watchHandles.forEach((e=>{var t;try{null===(t=null==e?void 0:e.remove)||void 0===t||t.call(e)}catch(e){}})),this.watchHandles=[]},this.onActiveViewChange=e=>{this.removeWatchers(),(null==e?void 0:e.view)?this.setState({loadStatus:u.Pending},(()=>h(this,void 0,void 0,(function*(){yield this.loadLegendModules(),this.setupWatchers(e.view),yield this.rebuildLegend(e.view)})))):this.setState({legendLayers:[],loadStatus:u.Fulfilled})},this.onDataSourceCreated=e=>{this.dataSource=e,this.setState({loadStatus:u.Pending},(()=>h(this,void 0,void 0,(function*(){yield this.loadLegendModules();const t=yield this.createViewByDataSource(e);this.setupWatchers(t),yield this.rebuildLegend(t)}))))},this.onCreateDataSourceFailed=e=>{},this.setupWatchers=e=>{const{reactiveUtils:t}=this;t&&e&&(this.watchHandles.push(t.watch((()=>e.scale),(()=>{this.rebuildLegend(e)}))),this.watchHandles.push(e.map.allLayers.on("change",(()=>{this.rebuildLegend(e)}))),e.map.allLayers.forEach((i=>{this.watchHandles.push(t.watch((()=>[i.visible,i.renderer,i.title]),(()=>{this.rebuildLegend(e)})))})))},this.rebuildLegend=e=>h(this,void 0,void 0,(function*(){var t,i,o,s,l,r;const n=e||this.mapView||this.sceneView;if(!n||!n.map)return;const a=this.props.config,d=null===(t=null==a?void 0:a.onlyVisibleLayers)||void 0===t||t,c=null===(i=null==a?void 0:a.showLayerTitles)||void 0===i||i,h=null!==(l=null===(s=null===(o=n.map.allLayers)||void 0===o?void 0:o.toArray)||void 0===s?void 0:s.call(o))&&void 0!==l?l:[],p=[];for(const e of h){const t=e;if("feature"!==t.type)continue;if(d&&!t.visible)continue;null===(r=this.props.config)||void 0===r||r.legendMode;const i=n.scale,o=t.minScale||0,s=t.maxScale||0;if(o&&i>o||s&&i<s)continue;const l=this.getLegendItemsFromRenderer(t.renderer,t.title);l.length&&p.push({key:String(t.id||t.uid||t.title),title:c&&t.title||"",items:l})}this.setState({legendLayers:p,loadStatus:u.Fulfilled})})),this.getLegendItemsFromRenderer=(e,t)=>{if(!e)return[];const i=e,o=[];return"simple"===i.type&&i.symbol?(o.push({key:"simple",label:i.label||t||"",symbol:i.symbol}),o):"unique-value"===i.type&&Array.isArray(i.uniqueValueInfos)?(i.uniqueValueInfos.forEach(((e,t)=>{(null==e?void 0:e.symbol)&&o.push({key:`uv-${t}`,label:e.label||e.value||"",symbol:e.symbol})})),i.defaultSymbol&&(i.defaultLabel||i.defaultSymbol)&&o.push({key:"uv-default",label:i.defaultLabel||"Other",symbol:i.defaultSymbol}),o):"class-breaks"===i.type&&Array.isArray(i.classBreakInfos)?(i.classBreakInfos.forEach(((e,t)=>{(null==e?void 0:e.symbol)&&o.push({key:`cb-${t}`,label:e.label||"",symbol:e.symbol})})),o):[]},this.onResize=({width:e})=>{this.currentWidth=e},this.renderSymbolPreview=(e,t)=>h(this,void 0,void 0,(function*(){var i,o;if(!e||!t||!this.symbolUtils)return;const s=null!==(o=null===(i=this.props.config)||void 0===i?void 0:i.swatchSize)&&void 0!==o?o:18;for(;e.firstChild;)e.removeChild(e.firstChild);try{const i=this.symbolUtils;if("function"==typeof i.renderPreviewHTML){const o=yield i.renderPreviewHTML(t,{size:s});e.appendChild(o)}else if("function"==typeof i.renderPreview){const o=yield i.renderPreview(t,{size:s});e.appendChild(o)}}catch(e){}})),this.state={loadStatus:u.Pending,widgetKey:Math.random(),legendLayers:[]}}componentDidUpdate(e){this.props.config!==e.config&&(this.setState({widgetKey:Math.random()}),this.rebuildLegend())}componentWillUnmount(){this.removeWatchers(),this.destroyView()}createViewByDataSource(t){return h(this,void 0,void 0,(function*(){return yield this.loadViewModules(t).then((()=>h(this,void 0,void 0,(function*(){return t.type===e.DataSourceTypes.WebMap?yield new Promise(((e,t)=>{this.createWebMapView(this.MapView,e,t)})):t.type===e.DataSourceTypes.WebScene?yield new Promise(((e,t)=>{this.createSceneView(this.SceneView,e,t)})):Promise.reject(new Error(null))}))))}))}destroyView(){this.mapView&&!this.mapView.destroyed&&this.mapView.destroy(),this.sceneView&&!this.sceneView.destroyed&&this.sceneView.destroy(),this.mapView=null,this.sceneView=null}getDefaultStyleConfig(){return{useCustom:!1,background:{color:"",fillType:i.FillType.FILL},fontColor:""}}getStyleConfig(){return this.props.config.style&&this.props.config.style.useCustom?this.props.config.style:this.getDefaultStyleConfig()}render(){var l,r,n,d,c,h,p,g;const v=this.props.useMapWidgetIds&&this.props.useMapWidgetIds[0],y=this.props.useDataSources&&this.props.useDataSources[0];let f=null,m=null;if(v?m=(0,e.jsx)(t.JimuMapViewComponent,{useMapWidgetId:null===(l=this.props.useMapWidgetIds)||void 0===l?void 0:l[0],onActiveViewChange:this.onActiveViewChange}):y&&(m=(0,e.jsx)(e.DataSourceComponent,{useDataSource:y,onDataSourceCreated:this.onDataSourceCreated,onCreateDataSourceFailed:this.onCreateDataSourceFailed})),v||y){const t=this.props.config,i=null!==(r=null==t?void 0:t.swatchSize)&&void 0!==r?r:18,o=null!==(n=null==t?void 0:t.titleFontSize)&&void 0!==n?n:14,s=null!==(d=null==t?void 0:t.itemFontSize)&&void 0!==d?d:13,l=null!==(c=null==t?void 0:t.rowGap)&&void 0!==c?c:8,a=null!==(h=null==t?void 0:t.layerGap)&&void 0!==h?h:12,v=null!==(p=null==t?void 0:t.columns)&&void 0!==p?p:1,y=Math.max(1,Math.min(5,v)),w=null!==(g=null==t?void 0:t.columnGap)&&void 0!==g?g:12,b={fontSize:o,fontWeight:600,marginBottom:l,color:(null==t?void 0:t.layerTitleColor)||void 0,fontFamily:(null==t?void 0:t.layerTitleFontFamily)||void 0},S={fontSize:s,lineHeight:1.2,color:(null==t?void 0:t.itemLabelColor)||void 0,fontFamily:(null==t?void 0:t.itemLabelFontFamily)||void 0};let V=null;this.state.loadStatus===u.Pending&&(V=(0,e.jsx)("div",{className:"jimu-secondary-loading"})),f=(0,e.jsx)("div",{key:this.state.widgetKey,className:"widget-legend",ref:this.legendWrapperRef,style:{height:"100%",position:"relative"}},V,(0,e.jsx)("div",{style:{height:"100%",overflow:"auto"}},this.state.legendLayers.map((t=>(0,e.jsx)("div",{key:t.key,style:{marginBottom:a}},t.title?(0,e.jsx)("div",{style:b},t.title):null,(0,e.jsx)("div",{style:{display:"grid",gridTemplateColumns:`repeat(${y}, minmax(0, 1fr))`,rowGap:l,columnGap:w}},t.items.map((t=>(0,e.jsx)("div",{key:t.key,style:{display:"flex",alignItems:"center",gap:8,minWidth:0}},(0,e.jsx)("div",{style:{width:i,height:i,display:"flex",alignItems:"center",justifyContent:"center",flex:"0 0 auto"},ref:e=>{e&&this.renderSymbolPreview(e,t.symbol)}}),(0,e.jsx)("div",{style:Object.assign(Object.assign({},S),{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}),title:t.label},t.label))))))))),(0,e.jsx)("div",{style:{position:"absolute",display:"none"},ref:this.mapContainerRef},"mapContainer"),(0,e.jsx)("div",{style:{position:"absolute",display:"none"}},m),(0,e.jsx)(e.ReactResizeDetector,{targetRef:this.legendWrapperRef,handleHeight:!0,handleWidth:!0,onResize:this.onResize}))}else f=(0,e.jsx)("div",{className:"widget-legend"},(0,e.jsx)(i.WidgetPlaceholder,{icon:a(),autoFlip:!0,message:this.props.intl.formatMessage({id:"_widgetLabel",defaultMessage:s}),widgetId:this.props.id}));return(0,e.jsx)("div",{css:o(this.props.theme,this.getStyleConfig()),className:"jimu-widget"},f)}}p.versionManager=c;const g=p;function v(e){l.p=e}})(),r})())}}}));