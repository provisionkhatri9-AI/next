  import { Elysia } from "elysia";
  import {db} from "./db"
  import { users } from "./db/schema";
  import {news} from "./db/schema"
  import {cors} from "@elysiajs/cors"
  import {eq,desc} from "drizzle-orm"
  import { staticPlugin } from "@elysiajs/static";

  import {t} from "elysia"


  const app = new Elysia()

  app.use(cors({
    origin:"http://localhost:3000"
  }))

  app.use(
    staticPlugin({
      assets : "public",
      prefix: "/"
    
    })
  )

  app.post("/signup", async({body})=>{

    const data = body as {
      username: string
      address: string
      email:string
      password:string

    }

    await db.insert(users).values({
      username: data.username,
      address:data.address,
      email:data.email,
      password:data.password
    })

    return {
      message : "created successfully"
    }
  })
app.post("/login",async ({body, set})=>{
  const data = body as{
    username: string
    password : string
  }

  const user = await db.query.users.findFirst({
    where : eq(users.username, data.username)
  })

  if(!user){
    set.status =404
    return{
      message: "no user found"

    }
  }

  if(user.password != data.password){
    set.status = 401
    return{
      message: "errorp"
    }
  }

  return{
    message:"success"
  }
})


app.post("/postnews", async({body})=>{

  const data = body as {
    image : string
    heading: string
    detail:string
  }

  const insertedNews= await db.insert(news).values({
    image : data.image,
    heading: data.heading,
    detail : data.detail
  }).returning()

  return insertedNews[0]
})



app.post(
  "/upload",
  async ({ body }) => {

    const { image } = body;

    const filename = `${Date.now()}-${image.name.replace(/\s+/g, "-")}`;

    await Bun.write(`./public/uploads/${filename}`, image);

    return {
      url: `http://localhost:3003/uploads/${filename}`
    };
  },
  {
    body: t.Object({
      image: t.File()
    })
  }
);


app.get("/news/:id", async({params})=>{
  const singleNews = await db.query.news.findFirst({
    where : eq(news.id, Number(params.id))
  })
  return singleNews
})

app.get("/allnews", async()=>{
  const allNews = await db.select().from(news).orderBy(desc(news.date))

  return allNews
})

app.get("/latestnews", async()=>{
  const latestNews = await db.select().from(news).orderBy(desc(news.date)).limit(10)

  return latestNews
})

  app.listen(3003,()=>{
    console.log("serverrunning")
  });


