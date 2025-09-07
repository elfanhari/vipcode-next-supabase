import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import supabase from "@/lib/db";
import { IUser } from "@/types/user";
import { ArrowRight, EyeIcon, SkipBackIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const Home = () => {
  const router = useRouter();
  const [users, setUsers] = useState<IUser[]>([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const { data, error } = await supabase
        .from('users')
        .select(`*, jobs(id, name)`)
        .order('id', { ascending: true })
        ;
      if (error) console.log('Error fetching users:', error);
      else setUsers(data);
    };

    fetchUsers();
  }, [supabase]);

  console.log(users);

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between">
        <h1 className="text-3xl font-bold mb-4 py 8">User</h1>
        <div className=" mb-4">
          <Button className="font-bold" onClick={() => router.push('/admin')}>
            <ArrowRight /> Go to Dashboard
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
                  <Badge className="my-2">{user.jobs?.name}</Badge>
                  <p className="text-gray-600">{user.email}</p>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Link href={`/user/${user.id}`} className="w-full">
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  <EyeIcon />
                  View Profile
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div >
  );
}

export default Home;
