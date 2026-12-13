

Gada electronic me mobile lene gya koi aadmi 

to agar wo mobile dukkkaan me nhi gosown mew h to jethalala godown se leke aa gya and iphone purchase kiya 


ab 100 customer aaye lene to aise me jetha lala baar baar godown me jaake aake fir bata rh ah to ab jetha lala jyada bimne wale products ko apne dukaan me rakh liya and now ab koi customer aayega to counter se utha ke de dega 



godown ---mongodb
counter  --- redis
jethalala---backedn server
customer ----user
product data--- api

memory inmemory database hai bohot jaldi data deta hai



user <---------->server<-------------->  database



maan ko mera user hai and wo kuch server se maanga data to agar system me redis h to server pahle redis ke passs hi jata hai agar mil gya to cache hit hota ahai and result redis se leke server ko de dega

and 2nd case ki user ne server4 se kuch data maang and wo redis v h system me but resis ke pass nhi h wo data to wo cache miss hoga and fir server jkko bolega ki mere pass nhi hai then server database se laane jayega database ke pass to hoga hi then wo datadb server ko deta h saathj me wo redis me v daal deta h taaki baad me koi aaye to usko mil jaaye



redis is inmemory key value database used for super fast data access


use case---api cache session , otp , rate llimmiting , queue , ai memory




first start woth docker compose


services:
  redis:
    image: redis
    ports:
      - "6379:6379"


then do docker compose up

noe make a node seer and  post and get api

then npm i ioredis


e.nv me ye daal 
REDIS_URL=redis://localhost:6379


now creqte a instance for the redis

const redis =new  Redis(process.env.REDIS_URL)







Queue
quweue ek waiting line hoti hai jisme backend tastks store hote hai taaki  unhe backgrounf me process kiya jaa sake bina user ko wait karwaaye


BULLMQ use hota hai iske liye




dekho mera platform hai and waha usme maine signuo kiya hai with tha help of the name email and password then create user in the db bgcz maine kiya hai singup then mujhe email jana h to emaiul jaane k liye mera response user ko jaldi aa jaaye iske liye main use karunga ek queueu and with the reis i will us eBULLMQ where mera jo email bhejne kaa kaam hai pahjle quueue me chala jayega then queuue me jo worker hota hai wo ek ke karke mera job lega then usko execute kar dega and ussepahgle mere response user ke pass aa jayega and user khush 

first
npm i bullmq

then queue.js
worker.js