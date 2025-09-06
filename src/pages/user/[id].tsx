import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import supabase from "@/lib/db";
import { IUser } from "@/types/user";
import { Ellipsis, SkipBackIcon } from "lucide-react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const ShowUser = () => {
  const router = useRouter();
  const [user, setUser] = useState<IUser | null>(null);

  useEffect(() => {

    if (router.query.id) {

      const fetchUser = async () => {
        const { data, error } = await supabase
          .from('users')
          .select(`
              id,
              name,
              email,
              jobs (
                id,
                name
              )
            `)
          .eq('id', router.query.id)
          .single()
          ;

        if (error) console.log('Error:', error);
        else setUser(data as IUser);
        console.log('User data:', data)
          ;

      };

      fetchUser();
    }
  }, [router.query.id]);
  return <>

    <div className="container mx-auto py-8">
      <div className="mb-4 w-full flex justify-between">
        <div className="text-3xl font-bold mb-2">Detail User</div>
      </div>
      <Card>
        <CardHeader className="border-b pb-0 pt-2">
          <CardTitle className="text-2xl font-bold py-0 mb-0">
            {user?.name}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {user ? (
            <div>
              <ul>
                <li><strong>Name:</strong> {user.name}</li>
                <li><strong>Email:</strong> {user.email}</li>
                <li><strong>Job:</strong> {user.jobs?.name}</li>
                <li></li>
              </ul>
            </div>
          ) : (
            <p>Loading...</p>
          )}
        </CardContent>
        <CardFooter className="border-t pt-0">
          <Button onClick={() => router.push('/')} className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
            <SkipBackIcon className="mr-1" />
            Back to Home
          </Button>
        </CardFooter>
      </Card>
    </div>
  </>;
}

export default ShowUser;
