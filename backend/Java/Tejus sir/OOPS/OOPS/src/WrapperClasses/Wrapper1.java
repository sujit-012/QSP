package WrapperClasses;

public class Wrapper1 {
	public static void main(String [] args)
	{
		int a = 234;
		Integer i1 = new Integer(a);
		
		Integer i2 = new Integer(234);
		
		System.out.println(i1);
		System.out.println(i2);
		System.out.println(i1 == i2);
		System.out.println(i1.equals(i2));
		System.out.println(i1.hashCode());
		System.out.println(i1.hashCode());
		System.out.println(i2.hashCode());
	}
}
