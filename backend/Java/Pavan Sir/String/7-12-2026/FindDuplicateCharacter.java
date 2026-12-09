class FindDuplicateCharacter 
{
	public static void main(String[] args) 
	{
		String str = "programming";
		findDuplicate(str);
	}
	
	public static void findDuplicate(String str)
	{
		int [] freq = new int[256];
		
		for(int i = 0; i < str.length(); i++)
		{
			char ch = str.charAt(i);
			
			freq[ch]++;
		}
		
		for(int i = 0; i < str.length(); i++)
		{
			char ch = str.charAt(i);
			
			if(freq[ch] > 1)
			{
				System.out.println(ch);
				freq[ch] = 0;
			}
		}
	}
}
