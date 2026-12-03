import java.util.Arrays;
class Practice 
{
	public static void main(String[] args) 
	{
		int [] num = {50, 70, 30, 60, 40, 10};
		System.out.println(Arrays.toString(num));
		sort(num);
		System.out.println(Arrays.toString(num));
	}
	
	public static void sort(int [] num)
	{
		for(int i = 1; i < num.length; i++)
		{
			int key = num[i];
			
			int j = i - 1;
			
			while(j >= 0 && num[j] > key)
			{
				num[j + 1] = num[j];
				j--;
			}
			
			num[j + 1] = key;
		}
	}
}
