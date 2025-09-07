import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import supabase from "@/lib/db";
import { IUser } from "@/types/user";
import { DialogClose } from "@radix-ui/react-dialog";
// import { DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu";
import { ArrowLeftIcon, Ellipsis, HomeIcon } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/router";
import { FormEvent, useEffect, useState } from "react";
import { toast } from "sonner";

const AdminPage = () => {
  const router = useRouter();
  const [users, setUsers] = useState<IUser[]>([]);
  const [createDialog, setCreateDialog] = useState(false);
  const [SelectedUser, setSelectedUser] = useState<{
    user: IUser;
    action: 'edit' | 'delete';
  } | null>(null);
  const [jobs, setJobs] = useState<any[]>([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const { data, error } = await supabase
        .from('users')
        .select('*, jobs(id, name)')
        .order('age', { ascending: false });
      ;
      if (error) console.log('Error fetching users:', error);
      else setUsers(data);
    };

    fetchUsers();
  }, [supabase]);

  const handleAddUser = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    try {
      const { data, error } = await supabase
        .from('users')
        // .insert(Object.fromEntries(formData)) // all
        .insert({
          name: formData.get('name'),
          email: formData.get('email'),
          age: Math.floor(Math.random() * 50) + 15,
          avatar: `https://i.pravatar.cc/150?u=${formData.get('email')}`,
          job_id: formData.get('job_id'),
        })
        .select('*, jobs(id, name)');

      if (error) {
        console.log('Error adding user:', error);
      } else {
        if (data) {
          setUsers((prevUsers) => [...prevUsers, ...data]);
        }
        toast.success('User added successfully!');
        setCreateDialog(false);
      }
    }
    catch (error) { }
  };

  useEffect(() => {
    const fetchJobs = async () => {
      const { data, error } = await supabase
        .from('jobs')
        .select('*');
      ;
      if (error) console.log('Error fetching jobs:', error);
      else setJobs(data || []);
    };

    fetchJobs();
  }, []);

  const handleDeleteUser = async () => {
    try {
      const { data, error } = await supabase
        .from('users')
        .delete()
        .eq('id', SelectedUser?.user.id);

      if (error) {
        console.log('Error delete user:', error);
      } else {
        setUsers((prev) =>
          prev.filter((menu) => menu.id !== SelectedUser?.user.id)
        );
        toast.success(`User ${SelectedUser?.user.name} deleted successfully!`);
        setSelectedUser(null);
      }
    }
    catch (error) { }
  };

  return (
    <div className="container mx-auto py-8">
      <div className="mb-4 w-full flex justify-between">
        <div className="text-3xl font-bold mb-2">Data User</div>
        <Dialog open={createDialog} onOpenChange={setCreateDialog}>
          <DialogTrigger asChild>
            <Button className="font-bold">Add User</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md bg-neutral-50">
            <form action="" onSubmit={handleAddUser} className="space-y-4">
              <DialogHeader className="mb-4">
                <DialogTitle className="text-2xl font-bold">Create</DialogTitle>
                <DialogDescription>
                  Add a new user to the database.
                </DialogDescription>
              </DialogHeader>
              <div className="grid w-full gap-4">

                <div className="grid w-full gap-1 5">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" name="name" placeholder="Input Name" required />
                </div>

                <div className="grid w-full gap-1 5">
                  <Label htmlFor="email">Email</Label>
                  <Input type="email" id="email" name="email" placeholder="Input Email" required />
                </div>

                <div className="grid w-full gap-1 5">
                  <Label htmlFor="job_id">Job</Label>
                  <Select name="job_id" required>
                    <SelectTrigger className="w-full" id="job_id" >
                      <SelectValue placeholder="Select a job" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Jobs</SelectLabel>
                        {jobs.map((job) => (
                          <SelectItem value={job.id.toString()}>
                            {job.name}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>

              </div>
              <DialogFooter className="justify-between pt-2">
                <DialogClose asChild>
                  <Button variant="outline" className="mr-1 text-neutral-50">Cancel</Button>
                </DialogClose>
                <Button type="submit" className="bg-blue-500 text-white hover:bg-blue-600">Save</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
        {/* <Button className="font-bold">Add User</Button> */}
      </div>
      <div className="">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-100">
              <TableHead className="text-neutral-600 font-bold">Image</TableHead>
              <TableHead className="text-neutral-600 font-bold">Name</TableHead>
              <TableHead className="text-neutral-600 font-bold">Email</TableHead>
              <TableHead className="text-neutral-600 font-bold">Age</TableHead>
              <TableHead className="text-neutral-600 font-bold">Job</TableHead>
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
                <TableCell>{user.jobs?.name}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger>
                      <Ellipsis className="cursor-pointer" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuLabel>Action</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>Edit</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive"
                        onClick={() => setSelectedUser({ user, action: 'delete' })}
                      >Delete</DropdownMenuItem>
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

      {/* Delete User */}
      <Dialog open={SelectedUser !== null && SelectedUser.action === 'delete'} onOpenChange={(open) => {
        if (!open) setSelectedUser(null);
      }}>
        {/* <DialogTrigger asChild>
          <Button className="font-bold">Delete User</Button>
        </DialogTrigger> */}
        <DialogContent className="sm:max-w-md bg-neutral-50">
          <DialogHeader className="mb-4">
            <DialogTitle className="text-2xl font-bold">Create</DialogTitle>
            <DialogDescription>
              Are you sure want to delete this user:  <b>{SelectedUser?.user.name}</b> ?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="justify-between pt-2">
            <DialogClose asChild>
              <Button variant="outline" className="mr-1 text-neutral-50">Cancel</Button>
            </DialogClose>
            <Button onClick={() => handleDeleteUser()} className="bg-red-500 text-white hover:bg-red-600">Yes, delete!</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </div >
  )
};

export default AdminPage;
