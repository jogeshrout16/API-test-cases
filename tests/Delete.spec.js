import { test, expect } from '@playwright/test';

test('Delete API Test', async ({ request }) => {

  // Create Auth Token
  const userdata = {
    username: "admin",
    password: "password123"
  };

  const responseauth = await request.post(
    "https://restful-booker.herokuapp.com/auth",
    {
      headers: { "Content-Type": "application/json" },
      data: userdata
    }
  );

  const jsonresponse = await responseauth.json();
  const token = jsonresponse.token;
  console.log("Token is: " + token);


  // Create Booking
  const newdata = {
    firstname: "Jim",
    lastname: "Brown",
    totalprice: 111,
    depositpaid: true,
    bookingdates: {
      checkin: "2018-01-01",
      checkout: "2019-01-01"
    }
  };

  const newbooking = await request.post(
    "https://restful-booker.herokuapp.com/booking",
    {
      headers: { "Content-Type": "application/json" },
      data: newdata
    }
  );

  const responsenewbooking = await newbooking.json();
  console.log(responsenewbooking);

  const bookingId = responsenewbooking.bookingid;


  // Delete Booking
  const deleteresponse = await request.delete(
    "https://restful-booker.herokuapp.com/booking/" + bookingId,
    {
      headers: {
        "Content-Type": "application/json",
        "Cookie": "token=" + token
      }
    }
  );

  console.log(deleteresponse.status());
  console.log(deleteresponse.statusText());

  expect(deleteresponse.status()).toBe(201);
});