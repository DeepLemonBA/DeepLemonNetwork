import '@/components/SameImagesList/SameImagesList.scss'
type SameImagesListPropType = {
  imagesUrl: string[],
  onClickOfEachImage?: (index:number) => void,
}
const SameImagesList = (prop: SameImagesListPropType) => {
  return(
    <ul className = "square-pictures-warpper">
      {prop.imagesUrl.map((item, index) => {
        return (
            <li 
              key = {index} className='picture-warpper' 
              onClick={() => {
                if(prop.onClickOfEachImage){
                  prop.onClickOfEachImage(index);
                  return;
                }else{
                  return;
                }
              }}>
                <img src = {item}/>
            </li>
          )
        })
      }
    </ul>
  )
}
export default SameImagesList;