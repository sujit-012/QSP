class PrintSubArrWhoseLnegthEven 
{
	public static void main(String[] args) 
	{
		int[] arr = {10, 20, 30};
		printArray(arr);
	}
	
	public static void printArray(int [] arr)
	{
		for(int i = 0; i < arr.length; i++)
		{
			for(int j = i; j < arr.length; j++)
			{
				int length = j - i + 1;
				
				if(length % 2 == 0)
				{
					System.out.print("(");
					
					for(int k = i; k <= j; k++)
					{
						System.out.print(arr[j]);
						if(k < j)
						{
							System.out.print(",");
						}
					}
					
					if(k < 
}
