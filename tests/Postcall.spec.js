import { test, expect } from '@playwright/test';

test('Execute the post call', async ({ request }) => {
  const response = await request.post('https://restful-booker.herokuapp.com/booking',
    {
    
      data: {
        firstname: "Jogesh",
        lastname: "Rout",
        totalprice: 1000,
        depositpaid: true,
        bookingdates: {
          checkin: "2018-01-01",
          checkout: "2019-01-01"
        },
        additionalneeds: "super bowls"
      }
    }
  );
//Response
 const responseBody = await response.json();
  console.log(responseBody);
//Validate Status code
expect(response.ok()).toBeTruthy()
expect(response.status()).toBe(200)
//Validate response body inside json

//expect(response.booking).toHaveProperty("firstname","Jogesh")
})