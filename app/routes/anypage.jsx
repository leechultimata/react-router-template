import Image from "../components/image";
import PageHeader from "../components/page-header";
import TextBlock from "../components/text-block";

export async function loader(){
  const remoteData = await fetch("http://localhost:5173/data.json")
  const data = await remoteData.json()
  return data
}

export default function Home({params,loaderData}) {
  const slug = params.slug ?? "home"
  const page = loaderData.pages.filter((page) => page.slug === slug)[0]
  if(!page){
    return (
      <div>
        <PageHeader>404</PageHeader>
        <TextBlock>Страница не найдена</TextBlock>
      </div>
    )
  }
  return (
    <div>
      <PageHeader>{page.title}</PageHeader>
      {
        page.content.map( (block, index) => {
          if(block.blockType === "textblock"){
            return  <TextBlock key={index}>{block.text}</TextBlock>
          }
          else if(block.blockType === "image"){
            return <Image url={block.url} width={block.width} height={block.height}/>
          }
          return null
        })
      }
    </div>
  )
}
