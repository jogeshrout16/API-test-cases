import { test, expect } from '@playwright/test';

test('Execute the Get call', async function({ request }) {
     const response=  await request.get("https://restful-booker.herokuapp.com/booking")
      console.log(response)
            const jsonformat=await response.json()
            console.log(jsonformat)
      const statuscode= await response.status()
     console.log(statuscode)
     expect(statuscode).toBe(200)

    // expect(jsonformat.bookingid).toBe(255)
})  