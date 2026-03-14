export default function Page({ params }) {
    // fetch your blog by its slug
    let languages = ["python", "javascript", "java", "c++", "c#"]
    if(languages.includes(params.slug)){
        return <div>My Post: {params.slug}</div>
    }
    else{
        return <div>Sorry, this page does not exist</div>
    }
    // return <div>My Post: {params.slug}</div>
  }