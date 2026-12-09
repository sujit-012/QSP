class FirstUniqCharacter 
{
	public static void main(String[] args) 
	{
		String str = "swiss";
		System.out.println(firstUniChar(str));
	}
	
	public static char firstUniChar(String str)
	{
		int[] freq = new int[256];
		
		for(int i = 0; i < str.length(); i++)
		{
			char ch = str.charAt(i);
			
			freq[ch]++;
		}
		
		for(int i = 0; i < str.length(); i++)
		{
			char ch = str.charAt(i);
			
			if(freq[ch] == 1)
			{
				return ch;
			}
		}
		
		return ' ';
	}
}
