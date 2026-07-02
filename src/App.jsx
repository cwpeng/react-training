import {useState, useEffect} from "react";
function App(){
  // 要串接的網址 https://cwpeng.github.io/live-records-samples/data/products.json
  // 使用內建的 fetch 函式，串接網址取得資料
  const [data, setData]=useState(null);
  const getData=async function(){
    const src="https://cwpeng.github.io/live-records-samples/data/products.json";
    const response=await fetch(src); // 連線網址，取得回應
    const newData=await response.json(); // 使用 JSON 格式，解讀回應
    setData(newData);
  };
  // 使用 useEffect 只有在組件掛載的時候，執行一次
  useEffect(()=>{
    getData();
  }, []);
  if(data===null){
    return <div>Loading</div>;
  }else{
    return <>
      <h3>串接後端資料並顯示</h3>
      <div>
        {data.map(function(product, index){
          return <div key={index}>{product.name} - {product.price}</div>;
        })}
      </div>
    </>;
  }
}
export default App;