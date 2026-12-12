package WrapperClasses;

public class Wrapper1 {
	public static void main(String [] args)
	{
		Integer i1 = new Integer(10);
		System.out.println(i1);
		
		Integer i2 = new Integer(10);
		System.out.println(i2);
		
		System.out.println(i1 == i2);
		
		Integer i3 = 100;
		Integer i4 = 100;
		
		System.out.println(i4 == i3);
	}
}
