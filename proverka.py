#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
ToDoGlist - @>AB>5 ?@8;>65=85 4;O C?@02;5=8O A?8A:>< 7040G
"""

class ToDoList:
    def __init__(self):
        self.tasks = []

    def add_task(self, task):
        """>1028BL =>2CN 7040GC"""
        self.tasks.append({"task": task, "done": False})
        print(f" 040G0 4>102;5=0: {task}")

    def show_tasks(self):
        """>:070BL 2A5 7040G8"""
        if not self.tasks:
            print("\n!?8A>: 7040G ?CAB.")
            return

        print("\n=== !?8A>: 7040G ===")
        for i, task in enumerate(self.tasks, 1):
            status = "" if task["done"] else ""
            print(f"{i}. [{status}] {task['task']}")

    def mark_done(self, task_number):
        """B<5B8BL 7040GC :0: 2K?>;=5==CN"""
        if 1 <= task_number <= len(self.tasks):
            self.tasks[task_number - 1]["done"] = True
            print(f" 040G0 #{task_number} >B<5G5=0 :0: 2K?>;=5==0O")
        else:
            print(" 525@=K9 =><5@ 7040G8")

    def delete_task(self, task_number):
        """#40;8BL 7040GC"""
        if 1 <= task_number <= len(self.tasks):
            removed = self.tasks.pop(task_number - 1)
            print(f" 040G0 C40;5=0: {removed['task']}")
        else:
            print(" 525@=K9 =><5@ 7040G8")


def main():
    """;02=0O DC=:F8O ?@>3@0<<K"""
    todo_list = ToDoList()

    print("=" * 40)
    print("  >1@> ?>60;>20BL 2 ToDoGlist!")
    print("=" * 40)

    while True:
        print("\n--- 5=N ---")
        print("1. >:070BL 7040G8")
        print("2. >1028BL 7040GC")
        print("3. B<5B8BL 7040GC :0: 2K?>;=5==CN")
        print("4. #40;8BL 7040GC")
        print("5. KE>4")

        choice = input("\nK15@8B5 459AB285 (1-5): ").strip()

        if choice == "1":
            todo_list.show_tasks()

        elif choice == "2":
            task = input("2548B5 =0720=85 7040G8: ").strip()
            if task:
                todo_list.add_task(task)
            else:
                print(" 040G0 =5 <>65B 1KBL ?CAB>9")

        elif choice == "3":
            todo_list.show_tasks()
            try:
                task_num = int(input("2548B5 =><5@ 7040G8: "))
                todo_list.mark_done(task_num)
            except ValueError:
                print(" 2548B5 :>@@5:B=K9 =><5@")

        elif choice == "4":
            todo_list.show_tasks()
            try:
                task_num = int(input("2548B5 =><5@ 7040G8 4;O C40;5=8O: "))
                todo_list.delete_task(task_num)
            except ValueError:
                print(" 2548B5 :>@@5:B=K9 =><5@")

        elif choice == "5":
            print("\n> A2840=8O!")
            break

        else:
            print(" 525@=K9 2K1>@. >?@>1C9B5 A=>20.")


if __name__ == "__main__":
    main()
