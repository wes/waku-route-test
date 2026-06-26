import { Link } from 'waku';

export default async function DashboardIndex() {
  
    

  return (
    <div>
      <title>Dashboard Index</title>
      <h1 className="text-4xl font-bold tracking-tight">Dashboard Index</h1>
      
      <Link to="/" className="mt-4 inline-block underline">
        Return home
      </Link>
    </div>
  );
}


export const getConfig = async () => {
  return {
    render: 'dynamic',
  } as const;
};
