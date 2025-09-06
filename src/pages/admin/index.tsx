import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import supabase from "@/lib/db";
import { IUser } from "@/types/user";
// import { DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu";
import { ArrowLeftIcon, Ellipsis, HomeIcon } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const AdminPage = () => {
  const router = useRouter();
  const [users, setUsers] = useState<IUser[]>([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .order('age', { ascending: false });
      ;
      if (error) console.log('Error fetching users:', error);
      else setUsers(data);
    };

    fetchUsers();
  }, [supabase]);

  return (
    <div className="container mx-auto py-8">
      <div className="mb-4 w-full flex justify-between">
        <div className="text-3xl font-bold mb-2">Data User</div>
        <Button className="font-bold">Add User</Button>
      </div>
      <div className="">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-100">
              <TableHead className="text-neutral-600 font-bold">Image</TableHead>
              <TableHead className="text-neutral-600 font-bold">Name</TableHead>
              <TableHead className="text-neutral-600 font-bold">Email</TableHead>
              <TableHead className="text-neutral-600 font-bold">Age</TableHead>
              <TableHead className="text-neutral-600 font-bold">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user: IUser) => (
              <TableRow key={user.id}>
                <TableCell className="">
                  <Image src={user.avatar} alt={user.name} width={50} height={50} className="rounded-full" />
                </TableCell>
                <TableCell>{user.name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.age}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger>
                      <Ellipsis className="cursor-pointer" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuLabel>Action</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>Edit</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>)
            )}
          </TableBody>
        </Table>
      </div>
      <Button onClick={() => router.push('/')} className="px-4 py-2 mt-2 bg-blue-500 text-white rounded hover:bg-blue-600">
        <HomeIcon className="mr-1" />
        Goes to Home
      </Button>
    </div >
  )
};

export default AdminPage;
