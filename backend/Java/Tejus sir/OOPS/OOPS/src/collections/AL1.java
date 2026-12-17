package collections;

import java.util.ArrayList;

public class AL1 {
	
	public static void main(String [] args)
	{
		ArrayList<Integer> al =  new ArrayList<Integer>();
		
		al.add(10);
		al.add(20);
		al.add(30);
		al.add(20);
		al.add(50);
		al.add(60);
		al.add(70);
		al.add(80);
		al.add(90);
		al.add(10);
		al.add(30);
		
//		System.out.println(al.indexOf(null));
		
		ArrayList<Integer> al2 = new ArrayList<Integer>();
		al2.add(10);
		al2.add(20);
		al2.add(30);
		
		al.retainAll(al2);
		System.out.println(al);
		
	}
}
