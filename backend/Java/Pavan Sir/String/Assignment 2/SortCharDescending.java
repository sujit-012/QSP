class SortCharDescending 
{
	public static void main(String[] args) 
	{
		String str = "programming";
		System.out.println(sortDescending(str));
	}
	
	public static String sortDescending(String str)
	{
		char [] ch = str.toCharArray();
		sort(ch);
		
		return new String(ch);
	}
	
	public static void sort(char[] ch)
	{
		if(ch.length == 1)
		{
			return;
		}
		
		char [] left = new char[ch.length/2];
		char [] right = new char[ch.length - left.length];
		
		for(int i = 0; i < left.length; i++)
		{
			left[i] = ch[i];
		}
		
		for(int i = 0; i < right.length; i++)
		{
			right[i] = ch[left.length + i];
		}
		
		sort(left);
		sort(right);
		merge(left, right, ch);
	}
		
	public static void merge(char[] left, char[] right, char [] ch)
	{
		int i = 0;
		int j = 0;
		int k = 0;
		
		while(i < left.length && j < right.length)
		{
			if(left[i] > right[j])
			{
				ch[k] = left[i];
				k++;
				i++;
			}
			else
			{
				ch[k] = right[j];
				j++;
				k++;
			}
		}
		
		while(i < left.length)
		{
			ch[k] = left[i];
			i++;
			k++;
		}
		
		while(j < right.length)
		{
			ch[k] = right[j];
			j++;
			k++;
		}
	}
}
