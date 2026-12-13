

maine claien server banmaye

now user badhe to 

maine pahle vertical scaling kiya hu 

then maine apne machine ka cpu and machine bohot badha diya powerr but agar user nhi aa rhe baad me to main kam kar diya machine ko


but we dont know kab kaise user aa jaaye

but user ko itna jhelne k liye humarta server nhi kar paayega crach kar jaayega down time ho jaaye 

jab hum ek machine ko power badha rhe h usko cost increate and usko badhne me rokna part ah system


so we do horizontal scaling

yaha user badhne par huma aisa same server aur le aa te hai and sabka ip address alag alag raht hai and user req bhejta hai to multiple machine me req devide ho jaayega but agar ek serve rka ip hai dns me to multimple serve rrahne pe dns kaise deg ato iske liye use hota hai load balancer and load balance4r k paas hhota hai public ip and dns ke paas hoga loadbalancer ka ip and user ka req load balancer k pass jayenga then load balancer req ko forward karega har ek server me usek accoerding  iske liye algo use hot hai like round robin ,,then yyah serve rcrach karne pe baaki sab sambhal leta hai extra server add v kardaket hai and load bana;ancwer usko divde v kar deta hai

load balancer hai distribute karnahai incoming traffic sources ko multople backend serve rs me


why it need taaki ovewrload na ho 


nginx use kar sakte hai iske liye the ELB v hai

hum padhegne NGINX

NGINX rverse proxy v hai

load balacnign routing
ssl



NGINX aie webser jaisa kaam karta now it is running on the port 8000 but agar main isko oad balancer jaisa kaam karun to wo connect derver se aaye data tko dikhayena naaki webser jaisa kaam kar rha h uska




docker exec -it level3-nginx-1  bash
cd etc
 cd nginx