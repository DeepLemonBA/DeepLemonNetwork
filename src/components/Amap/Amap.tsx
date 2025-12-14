import { useEffect, useRef } from "react";
import AMapLoader from "@amap/amap-jsapi-loader";
import './Amap.scss'
type AmapPropType = {
  name: string,
  position: [number,number],
  description?: string,
}
export default function Amap(prop:AmapPropType) {
  const map  = useRef<null | AMap.Map>(null);
  const amapContainerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    window._AMapSecurityConfig = {
      securityJsCode: "1b179584d74dd4bfd0afa3549bc2656d",
    };
    AMapLoader.load({
      key: "4915b5474ec407fffd12ba00b57a73cf", // 申请好的Web端开发者Key，首次调用 load 时必填
      version: "2.0", // 指定要加载的 JSAPI 的版本，缺省时默认为 1.4.15
      plugins: ["AMap.Scale","AMap.HawkEye"], //需要使用的的插件列表，如比例尺'AMap.Scale'，支持添加多个如：['...','...']
    })
      .then((AMap) => {
        map.current = new AMap.Map(amapContainerRef.current, {
          // 设置地图容器id
          viewMode: "2D", // 是否为3D地图模式
          zoom: 16, // 初始化地图级别
          center: prop.position, // 初始化地图中心点位置
        });

        let infoWIndow = new AMap.InfoWindow({
          content: `<div class='position-name'>${prop.name}</div>`,
          anchor: 'top-left'
        })
        infoWIndow.open(map.current!, prop.position);

        let hawkEye = new AMap.HawkEye({
          opened: true
        });
        map.current!.addControl(hawkEye);
        
      })
      .catch((e) => {
        console.log(e);
      });
    return () => {
      map.current?.destroy();
    };
  }, []);

  return (
    <div className="amap">
      <div
        ref={amapContainerRef}
        id="amap-container"
        className="container"
        style={{ height: "800px" }}
      ></div>
      <div className="amap-description">
        地点：{prop.name}
        {prop.description && <><br/>描述：{prop.description}</>}
      </div>
    </div>
  );
}
