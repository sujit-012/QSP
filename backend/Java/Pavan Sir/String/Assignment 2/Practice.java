import java.util.Arrays;
class Practice 
{
	public static void main(String[] args) 
	{
		Integer i1 = 50;
		System.out.println(i1.toString() + 100);
		
	}
	
	public static int[] leftShift(int [] num, int k)
	{
		int [] arr = new int[num.length];
		
		for(int i = 0; i < num.length; i++)
		{
			arr[i] = num[(i + k) % num.length];
		}
		
		return arr;
	}
	
	public static int[] rightShift(int[] num, int k)
	{
		int [] arr = new int[num.length];
		
		for(int i = 0; i < num.length; i++)
		{
			arr[(i + k) % num.length] = num[i];
		}
		
		return arr;
	}
	
	public static void bubbleSort(int [] num)
	{
		for(int i = 0; i < num.length - 1; i++)
		{
			for(int j= 0; j < num.length - 1 - i; j++)
			{
				int temp = num[j];
				num[j] = num[j + 1];
				num[j + 1] = temp;
			}
		}
	}
	
	
	public static void selectionSort(int [] num)
	{
		for(int i = 0; i < num.length - 1; i++)
		{
			int minIdx = i;
			
			for(int j = i + 1; j < num.length; j++)
			{
				if(num[j] < num[minIdx])
				{
					minIdx = j;
				}
			}
			
			int temp = num[i];
			num[i] = num[minIdx];
			num[minIdx] = temp;
		}
	}
	
	
	public static void insertionSort(int[] num)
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
	
	public static void divide(int [] num)
	{
		if(num.length == 1)
		{
			return;
		}
		
		
		int[] left = new int[num.length/2];
		int[] right = new int[num.length - left.length];
		
		for(int i = 0; i < left.length; i++)
		{
			left[i] = num[i];
		}
		
		for(int j = 0; j < right.length; j++)
		{
			right[j] = num[left.length + j];
		}
		
		divide(left);
		divide(right);
		
		merge(left, right, num);
	}
	
	public static void merge(int[] left, int[] right, int[] num)
	{
		int i = 0;
		int j = 0;
		int k = 0;
		
		while(i < left.length && j < right.length)
		{
			if(left[i] < right[j])
			{
				num[k] = left[i];
				i++;
			}
			else
			{
				num[k] = right[j];
				j++;
			}
			
			k++;
		}
		
		while(i < left.length)
		{
			num[k] = left[i];
			i++;
			k++;
		}
		
		while(j < right.length)
		{
			num[k] = right[j];
			j++;
			k++;
		}
	}
}
