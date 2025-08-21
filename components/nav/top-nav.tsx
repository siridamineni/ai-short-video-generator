import React from 'react';
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from '@/components/ui/menubar';
import Link from 'next/link';
function TopNav() {
  return (
    <Menubar className="flex item-center rounded-none h-14">
      <div className="flex-none">
        <MenubarMenu>
          <Link href="/">Logo</Link>
        </MenubarMenu>
      </div>
      <div className="flex flex-grow items-center justify-end gap-3">
        <MenubarMenu>
          <MenubarTrigger className="text-base font-normal">
            Dashboard
          </MenubarTrigger>
          <MenubarContent>
            <MenubarItem>Task 1</MenubarItem>
            <MenubarSeparator />
            <MenubarItem>Task 2</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </div>
    </Menubar>
  );
}

export default TopNav;
