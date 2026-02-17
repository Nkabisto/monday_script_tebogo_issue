import 'dotenv/config';

let query = `{
  boards (limit:5) {
    name 
    id
  } 
}`;

fetch("https://api.monday.com/v2", {
  method: 'post',
  headers: {
    'Content-Type' : 'application/json',
    'Authorization' : process.env.MONDAY_API_KEY 
  },
  body: JSON.stringify({
    'query': query
  })
})
  .then(res=>res.json())
  .then(res=>console.log(JSON.stringify(res, null, 2)));
