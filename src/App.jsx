import React, {useState, useEffect} from "react";
function App(){
  // 要串接的網址 https://cwpeng.github.io/live-records-samples/data/products.json
  // 使用內建的 fetch 函式，串接網址取得資料
  let [data, setData]=useState(null);
  let [error, setError]=useState(null);
  let getData=async function(){
    try{
      let src="https://cwpeng.github.io/live-records-samples/data/products.json";
      let response=await fetch(src); // 連線網址，取得回應
      if(!response.ok){
        throw new Error("連線失敗");
      }
      let newData=await response.json(); // 使用 JSON 格式，解讀回應
      setData(newData);
    }catch(err){
      setError(err.message);
    }
  };
  // 使用 useEffect 只有在組件掛載的時候，執行一次
  useEffect(()=>{
    getData();
  }, []);
  if(error!==null){
    return <div>發生錯誤：{error}</div>;
  }else if(data===null){
    return <div>Loading</div>;
  }else{
    return <>
      <h3>串接後端資料並顯示</h3>
      <div>
        {data.map(function(product){
          return <div key={product.number}>{product.name} - {product.price}</div>;
        })}
      </div>
    </>;
  }
}
export default App;