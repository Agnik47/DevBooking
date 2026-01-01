import React from 'react'

const EventDetails =  async ({params} : {params: Promise< {slug: string}>}) => {
    const slug = await params;
  return (
    <div>EventDetails</div>
  )
}

export default EventDetails