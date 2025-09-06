import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import supabase from "@/lib/db";
import { IUser } from "@/types/user";
import Image from "next/image";
import { useEffect, useState } from "react";

const Home = () => {
  const [users, setUsers] = useState<IUser[]>([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const { data, error } = await supabase.from('users').select('*');
      if (error) console.log('Error fetching users:', error);
      else setUsers(data);
    };

    fetchUsers();
  }, [supabase]);

  console.log(users);

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-4 py 8">User</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {users.map((user: IUser) => (
          <Card key={user.id} className="p-4">
            <CardContent className="mx-auto text-center mt-2">
              <Image
                src={user.avatar}
                alt={user.name}
                width={100}
                height={100}
                className="w-32 h-32 rounded-full mb-4 mx-auto" />
              <div className="mt-4 flex justify-between">
                <div>
                  <h4 className="font-semibold text-xl">{user.name}</h4>
                  <p className="text-gray-600">{user.email}</p>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full mb-4">Show</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div >
  );
}

export default Home;
