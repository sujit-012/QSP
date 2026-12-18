package collections;

import java.util.ArrayList;
import java.util.Iterator;

public class AL1 {
	
	public static void main(String [] args)
	{
		ArrayList<Integer> al = new ArrayList<Integer>();
		
		for(int i = 10; i <= 100; i = i + 10)
		{
			al.add(i);
		}
		
		
		System.out.println(al);
		
		Iterator<Integer> it = al.iterator();
		
		while(it.hasNext())
		{
//			Integer ele = ;
			if(it.next() % 2 == 0)
			{
				it.remove();
				System.out.println(it.next());
//				System.out.println(ele);
			}
			
		}
		
		System.out.println(al);
		
//		ArrayList<Integer> al2 = new ArrayList<Integer>();
//		al2.add(10);
//		al2.add(20);
//		al2.add(20);
//		al2.add(30);
//
//		System.out.println(al.subList(2, 2));
////		System.out.println(al.subList(1, 4));
//		System.out.println(al.size());
		
	}
}
