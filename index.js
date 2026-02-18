import 'dotenv/config';

const query1 = `{
  boards (ids:[5503319165]){
    items_page{
      cursor
      items{
        column_values{
          text
          column{
            title
          }
        }
      }
    }
  }
}`;

// Use a funtion to generate pagination queries with the current cursor
function getPaginationQuery(cursor){
  return  (cursor)=> `{
    next_items_page(cursor: "${cursor}"){
      cursor
      items{
        column_values{
          text
          column{
            title
          }
        }
      }
    }
  }`;
}

async function fetchMondayData(query){
  const response = await fetch("https://api.monday.com/v2", {
  method: 'post',
  headers: {
    'content-type' : 'application/json',
    'authorization' : process.env.MONDAY_API_KEY, 
    'api-version' : process.env.API_VERSION
  },
  body: JSON.stringify({
    'query': query
  })
});

  return response.json();
}

function extractDasNumbers(resp){
  // Check if the response has the expected structure
  if (!resp.data || !resp.data.boards || resp.data.boards.length === 0) {
    console.error("No boards found in response");
    console.log("Response data:", resp.data);
    return null;
  }

  const board = resp.data.boards[0];
  
  // Check if board has items_page
  if (!board.items_page) {
    console.error("No items_page found in board");
    console.log("Board data:", board);
    return;
  }
  
  const cursor = board.items_page.cursor;
  console.log("cursor:", cursor);

  // Check if items exists
  if (!board.items_page.items) {
    console.error("No items found in items_page");
    return null;
  }

  // extract "das number" for each line
  const dasnumbers = board.items_page.items.map(item =>{
    if (!item.column_values) return null;
    const dascolumn = item.column_values.find(col => col.column.title === "DAS Number");
    return dascolumn?.text ?? null;
  }).filter(value => value !== null); // Remove null values

  return {cursor , dasnumbers} ;
}

(async () => {
  try{
    let resp = await fetchMondayData(query1);   

    if(resp && resp.data){
      let allDasNumbers = [];
      let result = extractDasNumbers(resp);

      if(result){
        let { cursor, dasnumbers } = result;
        allDasNumbers.push(...das_numbers);

        // Continue fetching while there's a cursor and we got items
        while(cursor && das_numbers.lenth > 0){
          // Use cursor in pagination query
          resp = await fetchMondayData(getPaginatedQuery(cursor));

          if (!resp || !resp.data) break;

          const newResult = extractDasNumbers(resp);

          if (!newResult) break;

          cursor = newResult.cursor;
          dasnumbers = newResult.dasnumbers;
          dasNumbers.push(...das_numbers);
        }
      }else{
        console.warn("No board data returned from Monday.com");
      }
    } 
  } catch(err){
      console.error("error:", err);
    }
})();
