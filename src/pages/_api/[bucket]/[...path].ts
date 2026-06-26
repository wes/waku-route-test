


export async function GET(
	request: Request,
	props: Readonly<{
		params: { bucket: string; path: string[] };
	}>,
) {
  
  return Response.json({ message: `Hello user` });
}

